import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  useColorScheme,
  Dimensions,
} from 'react-native';
import MaterialCommunityIcon from '@expo/vector-icons/MaterialCommunityIcons';
import { safeOpenUrl } from '../../lib/utils/safeOpenUrl';

const { width: SCREEN_W } = Dimensions.get('window');

export interface UpdateModalProps {
  visible: boolean;
  storeUrl: string;
  currentVersion?: string;
  latestVersion?: string;
  isMandatory?: boolean;
  onClose?: () => void;
}

export default function UpdateModal({
  visible,
  storeUrl,
  currentVersion,
  latestVersion,
  isMandatory = false,
  onClose,
}: UpdateModalProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const handleUpdate = () => {
    safeOpenUrl(storeUrl, {
      errorTitle: 'Store Unavailable',
      errorMessage: 'Unable to open the app store on this device. Please visit the store directly.',
    });
  };

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={isMandatory ? undefined : onClose}
      accessibilityViewIsModal={true}>
      <View style={styles.backdrop}>
        <View
          accessible={true}
          accessibilityRole="alert"
          accessibilityLabel={`Update Available. Version ${latestVersion || 'new'} is ready to install.`}
          style={[
            styles.card,
            {
              backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
              borderColor: isDark ? 'rgba(192, 132, 252, 0.3)' : 'rgba(124, 58, 237, 0.15)',
            },
          ]}>
          {/* Badge */}
          <View style={styles.badgeContainer}>
            <View style={[styles.badge, { backgroundColor: isMandatory ? '#EF4444' : '#7C3AED' }]}>
              <MaterialCommunityIcon
                name={isMandatory ? 'alert-decagram' : 'rocket-launch'}
                size={14}
                color="#FFFFFF"
              />
              <Text style={styles.badgeText}>
                {isMandatory ? 'REQUIRED UPDATE' : 'NEW UPDATE AVAILABLE'}
              </Text>
            </View>
          </View>

          {/* Icon Circle */}
          <View
            style={[
              styles.iconCircle,
              {
                backgroundColor: isDark
                  ? 'rgba(124, 58, 237, 0.25)'
                  : 'rgba(124, 58, 237, 0.1)',
                borderColor: isDark ? '#A855F7' : '#7C3AED',
              },
            ]}>
            <MaterialCommunityIcon
              name="cellphone-arrow-down"
              size={36}
              color={isDark ? '#C084FC' : '#7C3AED'}
            />
          </View>

          {/* Title */}
          <Text style={[styles.title, { color: isDark ? '#F1F5F9' : '#1E1B4B' }]}>
            Upgrade UltimateHealth
          </Text>

          {/* Version Pill */}
          {(currentVersion || latestVersion) && (
            <View
              style={[
                styles.versionPill,
                {
                  backgroundColor: isDark ? '#0F172A' : '#F3E8FF',
                  borderColor: isDark ? 'rgba(192, 132, 252, 0.3)' : 'rgba(124, 58, 237, 0.2)',
                },
              ]}>
              <Text style={[styles.versionCurrent, { color: isDark ? '#94A3B8' : '#6B21A8' }]}>
                v{currentVersion || 'Current'}
              </Text>
              <MaterialCommunityIcon
                name="arrow-right-thin"
                size={16}
                color={isDark ? '#C084FC' : '#7C3AED'}
              />
              <Text style={[styles.versionNew, { color: isDark ? '#E9D5FF' : '#7C3AED' }]}>
                v{latestVersion || 'Latest'}
              </Text>
            </View>
          )}

          {/* Description */}
          <Text style={[styles.description, { color: isDark ? '#CBD5E1' : '#475569' }]}>
            {isMandatory
              ? 'A critical update is required to continue using UltimateHealth with important security, reliability, and health compliance updates.'
              : 'A newer version is available with enhanced performance, fresh health articles, community features, and bug fixes.'}
          </Text>

          {/* Actions */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              onPress={handleUpdate}
              accessibilityRole="button"
              accessibilityLabel="Update app now"
              accessibilityHint="Opens the app store to update the application"
              style={styles.updateButton}
              activeOpacity={0.85}>
              <MaterialCommunityIcon name="download" size={18} color="#FFFFFF" />
              <Text style={styles.updateButtonText}>Update Now</Text>
            </TouchableOpacity>

            {!isMandatory && (
              <TouchableOpacity
                onPress={onClose}
                accessibilityRole="button"
                accessibilityLabel="Remind me later"
                accessibilityHint="Dismisses the update dialog for now"
                style={[
                  styles.laterButton,
                  {
                    borderColor: isDark ? '#475569' : '#CBD5E1',
                  },
                ]}
                activeOpacity={0.7}>
                <Text style={[styles.laterButtonText, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                  Maybe Later
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  card: {
    width: Math.min(SCREEN_W - 48, 360),
    borderRadius: 24,
    borderWidth: 1.5,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  badgeContainer: {
    marginBottom: 16,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: 0.2,
  },
  versionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 14,
  },
  versionCurrent: {
    fontSize: 12,
    fontWeight: '500',
  },
  versionNew: {
    fontSize: 13,
    fontWeight: '800',
  },
  description: {
    fontSize: 13.5,
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: 24,
    paddingHorizontal: 4,
  },
  buttonContainer: {
    width: '100%',
    gap: 10,
  },
  updateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#7C3AED',
    paddingVertical: 14,
    borderRadius: 14,
    width: '100%',
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 4,
  },
  updateButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  laterButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    width: '100%',
  },
  laterButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
