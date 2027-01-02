// @ts-nocheck
import axios from 'axios';
import authAxios from './authAxios';
import {Alert, Platform, ToastAndroid} from 'react-native';
import store from '../../store/ReduxStore';
import {
  API_REQUEST_TIMEOUT_MS,
  API_TIMEOUT_ERROR_MESSAGE,
} from './ApiTimeout';
import {
  SECURE_KEYS,
  secureRetrieveItem,
  secureStoreItem,
} from '../storage/SecureStorageUtils';
import { REFRESH_TOKEN_API } from './APIUtils';
import { setUserToken } from '../../store/UserSlice';
import {
  awaitPendingSessionTeardown,
  teardownExpiredSession,
} from './sessionTeardown';
import {logApiError} from '../services/monitoring/networkLogger';
import {enqueueOfflineWrite} from './offlineQueue';

/**
 * Module-scoped flag to suppress duplicate "session expired" notifications
 * within a single session (e.g., when multiple in-flight requests all fail
 * with 401 at the same time).
 *
 * Reset this via `resetSessionExpiredNotification()` whenever a new valid
 * session starts (i.e., after a successful login).
 */
let sessionExpiredNotified = false;
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (err: unknown) => void;
}> = [];

const processQueue = (err: unknown, token: string | null = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (err) {
      reject(err);
    } else if (token) {
      resolve(token);
    }
  });
  failedQueue = [];
};

/**
 * Module-scoped interceptor IDs.
 *
 * Storing the numeric IDs returned by `.use()` lets us call `.eject()` before
 * re-registering — making `setupAxiosInterceptor()` safely idempotent even if
 * invoked multiple times (e.g. React Strict Mode double-effect, hot reloads).
 */
let _axiosReqId: number | null = null;
let _axiosResId: number | null = null;
let _authAxiosResId: number | null = null;

/**
 * Session-creation / credential-check endpoints that legitimately return HTTP
 * 401 when the supplied credentials are wrong (login, registration, OTP
 * verification, email verification, password change). A 401 from these
 * endpoints is a *credential failure*, NOT an expired session — tearing down
 * the user's otherwise-valid session here would force-log them out to guest
 * mode. Genuine session expiry only produces a 401 on requests against
 * protected resources, which are not listed here.
 */
const AUTH_ATTEMPT_ENDPOINTS = [
  '/user/login',
  '/user/register',
  '/user/forgotpassword',
  '/user/verifyOtp',
  '/user/verifypassword',
  '/user/update-password',
  '/user/verifyEmail',
  '/user/resend-verification-mail',
];

const isAuthAttemptEndpoint = (error: any): boolean => {
  const url: string = error?.config?.url ?? '';
  return AUTH_ATTEMPT_ENDPOINTS.some(path => url.includes(path));
};

/**
 * Resets the session-expired notification flag.
 * Call this from your login success handler so that if the *new* session
 * later expires, the user sees the notification again.
 *
 * @example
 * // In LoginScreen onSuccess:
 * import { resetSessionExpiredNotification } from '../../lib/api/setupAxiosInterceptor';
 * resetSessionExpiredNotification();
 */
export const resetSessionExpiredNotification = (): void => {
  sessionExpiredNotified = false;
};

/**
 * Shared error handler used by both axios instances.
 * Logs API errors safely and handles 401 Unauthorized specifically.
 *
 * The handler is async and awaits the session teardown before rejecting, so
 * by the time a caller's `catch` block runs — and navigates to the login /
 * guest screen — secure storage and Redux are already consistent. Previously
 * the storage clears were fired without `await`, letting navigation and
 * re-renders race the deletions.
 */
const handleError = async (error: any) => {
  // Log the API error securely without exposing secrets
  logApiError(error, undefined, {handler: 'axiosInterceptor'});

  const isNetworkError = !error.response && error.isAxiosError;
  const method = error.config?.method?.toUpperCase();
  
  if (isNetworkError && method && method !== 'GET') {
    // NEVER persist `headers`: error.config.headers contains the live
    // `Authorization: Bearer <token>`, and writing it to AsyncStorage would
    // store the session credential in plaintext on disk. The replay path in
    // offlineQueue relies on the global request interceptor to re-attach a
    // fresh token for the current session instead.
    const { url, method: configMethod, data } = error.config;
    await enqueueOfflineWrite({ url, method: configMethod, data });
  }

  // A 401 from a credential-check endpoint (login, OTP, password change, ...)
  // means the submitted credentials were wrong — not that the session expired.
  // Only tear down the session when a 401 rejects an authenticated request
  // against a protected resource.
  const originalRequest = error?.config;
  const isRefreshRequest = (originalRequest?.url ?? '').includes('/user/refreshToken');

  if (error?.response?.status === 401 && !isAuthAttemptEndpoint(error)) {
    const hadActiveSession = Boolean(store.getState().user.user_token);

    if (!isRefreshRequest && originalRequest && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise<string>((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((newToken) => {
          originalRequest.headers = originalRequest.headers ?? {};
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return axios(originalRequest);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const storedToken = await secureRetrieveItem(SECURE_KEYS.USER_TOKEN);
        if (storedToken) {
          const refreshRes = await axios.post(REFRESH_TOKEN_API, {
            refreshToken: storedToken,
          });
          const newToken =
            refreshRes?.data?.token ??
            refreshRes?.data?.accessToken ??
            refreshRes?.data?.refreshToken;

          if (newToken) {
            await secureStoreItem(SECURE_KEYS.USER_TOKEN, newToken);
            store.dispatch(setUserToken(newToken));
            processQueue(null, newToken);
            originalRequest.headers = originalRequest.headers ?? {};
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
            return axios(originalRequest);
          }
        }
        processQueue(error, null);
      } catch (refreshError) {
        processQueue(refreshError, null);
      } finally {
        isRefreshing = false;
      }
    }

    try {
      await teardownExpiredSession();
    } catch (teardownError) {
      // Never let a teardown failure replace the original API error.
      console.error('Failed to clear the expired session safely:', teardownError);
    }

    // Notify once to avoid alert/toast spam if multiple calls fail simultaneously,
    // and only when the user actually had an active session (not on fresh launch).
    if (hadActiveSession && !sessionExpiredNotified) {
      sessionExpiredNotified = true;
      const message =
        'Your session has expired. You are now browsing as a guest.';

      if (Platform.OS === 'android') {
        ToastAndroid.show(message, ToastAndroid.SHORT);
      } else {
        Alert.alert('Session Expired', message);
      }
    }
  }

  return Promise.reject(error);
};

/**
 * Configures axios with timeout defaults and response/request interceptors.
 *
 * Sets up:
 * - Global timeout configuration for both axios instances (default + authAxios)
 * - Request interceptor to dynamically attach the Bearer token
 * - Response interceptor for handling 401 (unauthorized) errors
 * - Automatic logout and guest mode activation on session expiry
 *
 * This function is **idempotent**: it ejects any previously registered
 * interceptors before re-registering, so it is safe to call more than once
 * (e.g. React Strict Mode double-effect, hot reloads, auth re-initialisation).
 * The previous doc-comment stated that `useEffect([])` was a sufficient guard —
 * that is only true in production; in development React Strict Mode deliberately
 * double-invokes effects, so an explicit eject guard is required.
 *
 * @example
 * ```typescript
 * // AppContent.tsx
 * useEffect(() => {
 *   setupAxiosInterceptor();
 * }, []);
 * ```
 */
export const setupAxiosInterceptor = () => {
  // --- Eject any previously registered interceptors -------------------------
  // This makes the function idempotent regardless of how many times it is
  // called. Without ejecting, each call appends a new interceptor handler,
  // leading to duplicate 401 logouts, repeated error toasts, and performance
  // degradation from stacked async handlers.
  if (_axiosReqId !== null) {
    axios.interceptors.request.eject(_axiosReqId);
  }
  if (_axiosResId !== null) {
    axios.interceptors.response.eject(_axiosResId);
  }
  if (_authAxiosResId !== null) {
    authAxios.interceptors.response.eject(_authAxiosResId);
  }
  // --------------------------------------------------------------------------

  // Ensure global axios instance has default Content-Type for JSON requests
  axios.defaults.headers.common['Content-Type'] = 'application/json';

  // Apply shared timeout defaults so requests cannot hang indefinitely
  // on slow or stalled networks.
  axios.defaults.timeout = API_REQUEST_TIMEOUT_MS;
  axios.defaults.timeoutErrorMessage = API_TIMEOUT_ERROR_MESSAGE;
  authAxios.defaults.timeout = API_REQUEST_TIMEOUT_MS;
  authAxios.defaults.timeoutErrorMessage = API_TIMEOUT_ERROR_MESSAGE;

  // Request interceptor: dynamically attach Bearer token before every request.
  // `config.headers ??= {}` guards against the rare case where an Axios adapter
  // or custom config omits the headers object entirely.
  _axiosReqId = axios.interceptors.request.use(
    async config => {
      config.headers ??= {} as typeof config.headers;

      // If a 401 teardown is in flight, let it finish before reading any
      // credentials. Redux is cleared only at the end of the teardown, so
      // without this gate a request could fall through to secure storage,
      // read the token currently being deleted, and re-attach it — earning
      // another 401 and kicking off another teardown in a loop.
      await awaitPendingSessionTeardown();

      let token = store.getState().user.user_token;
      if (!token) {
        token = await secureRetrieveItem(SECURE_KEYS.USER_TOKEN);
      }
      
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      } else {
        // Remove Authorization header to prevent sending "Bearer undefined/null"
        delete config.headers.Authorization;
      }
      return config;
    },
    error => Promise.reject(error),
  );

  // Attach error handler to both the global axios instance (used by existing hooks)
  // and authAxios (used by migrated code with the request interceptor).
  // Store returned IDs so we can eject on the next call.
  _axiosResId = axios.interceptors.response.use(response => response, handleError);
  _authAxiosResId = authAxios.interceptors.response.use(response => response, handleError);
};
