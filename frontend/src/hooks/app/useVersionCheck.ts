import { useCallback, useEffect, useRef, useState } from 'react';
import VersionCheck from 'react-native-version-check';
import { Platform } from 'react-native';
import Snackbar from 'react-native-snackbar';
import { safeOpenUrl } from '../../lib/utils/safeOpenUrl';
import { t } from '../../localization';

export interface UpdateInfo {
  isNeeded: boolean;
  currentVersion: string;
  latestVersion: string;
  storeUrl: string;
}

export interface UseVersionCheckOptions {
  autoCheck?: boolean;
}

export const useVersionCheck = (options: UseVersionCheckOptions = { autoCheck: true }) => {
  const [visible, setVisible] = useState(false);
  const [storeUrl, setStoreUrl] = useState('');
  const [currentVersion, setCurrentVersion] = useState<string>(() => {
    try {
      return VersionCheck.getCurrentVersion() || '3.3.0';
    } catch {
      return '3.3.0';
    }
  });
  const [latestVersion, setLatestVersion] = useState<string>('');
  const [isChecking, setIsChecking] = useState(false);
  const [isMandatory, setIsMandatory] = useState(false);
  const [updateInfo, setUpdateInfo] = useState<UpdateInfo | null>(null);

  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const checkForUpdate = useCallback(
    async ({ isManual = false }: { isManual?: boolean } = {}) => {
      if (Platform.OS === 'web') {
        if (isManual) {
          Snackbar.show({
            text: 'You are using the latest web version of UltimateHealth.',
            duration: Snackbar.LENGTH_SHORT,
          });
        }
        return null;
      }

      if (isManual) {
        Snackbar.show({
          text: t('settings.checkingForUpdates'),
          duration: Snackbar.LENGTH_SHORT,
        });
      }

      setIsChecking(true);

      try {
        const curVer = VersionCheck.getCurrentVersion() || currentVersion;
        if (isMountedRef.current) {
          setCurrentVersion(curVer);
        }

        const update = await VersionCheck.needUpdate();

        if (!isMountedRef.current) return null;

        if (update?.isNeeded) {
          const targetStoreUrl =
            update.storeUrl || (await VersionCheck.getStoreUrl().catch(() => ''));
          setStoreUrl(targetStoreUrl);
          setLatestVersion(update.latestVersion || '');
          setUpdateInfo({
            isNeeded: true,
            currentVersion: curVer,
            latestVersion: update.latestVersion || '',
            storeUrl: targetStoreUrl,
          });

          // Determine if mandatory: major version jump (e.g. 3.x -> 4.x)
          const curMajor = parseInt(curVer.split('.')[0] || '0', 10);
          const newMajor = parseInt((update.latestVersion || '').split('.')[0] || '0', 10);
          const mandatory = Boolean(newMajor > curMajor && curMajor > 0);
          setIsMandatory(mandatory);

          setVisible(true);

          if (isManual) {
            Snackbar.show({
              text: t('settings.updateAvailableAlert', { version: update.latestVersion }),
              duration: Snackbar.LENGTH_LONG,
            });
          }
          return update;
        } else {
          if (isManual) {
            Snackbar.show({
              text: t('settings.appUpToDate', { version: curVer }),
              duration: Snackbar.LENGTH_SHORT,
            });
          }
          return null;
        }
      } catch (error) {
        console.warn('[useVersionCheck] Failed to check for update:', error);
        if (isManual && isMountedRef.current) {
          Snackbar.show({
            text: t('settings.updateCheckFailed'),
            duration: Snackbar.LENGTH_SHORT,
          });
        }
        return null;
      } finally {
        if (isMountedRef.current) {
          setIsChecking(false);
        }
      }
    },
    [currentVersion]
  );

  const dismissUpdate = useCallback(() => {
    setVisible(false);
  }, []);

  const openStore = useCallback(async () => {
    const url = storeUrl || (await VersionCheck.getStoreUrl().catch(() => ''));
    if (url) {
      return safeOpenUrl(url, {
        errorTitle: 'Store Unavailable',
        errorMessage: 'Unable to open the app store on this device.',
      });
    }
    return false;
  }, [storeUrl]);

  useEffect(() => {
    if (options.autoCheck && Platform.OS !== 'web') {
      const timer = setTimeout(() => {
        checkForUpdate({ isManual: false });
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [checkForUpdate, options.autoCheck]);

  return {
    visible,
    storeUrl,
    currentVersion,
    latestVersion,
    isChecking,
    isMandatory,
    updateInfo,
    checkForUpdate,
    dismissUpdate,
    openStore,
  };
};
