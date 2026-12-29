import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  Alert,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcon from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { StatusBar } from 'expo-status-bar';
import { PRIMARY_COLOR } from '../../lib/ui/Theme';
import { wp, hp, fp } from '../../lib/ui/Metric';
import { useAppSelector } from '../../store/hooks';
import Snackbar from 'react-native-snackbar';
import { useTranslation } from '../../localization';
import { usePreferences } from '../../contexts/PreferencesContext';
import {
  resolveThemeMode,
  THEME_PREFERENCES,
} from '../../lib/ui/themePreference';
import HipaaComplianceModal from '../../components/common/HipaaComplianceModal';
import { useVersionCheck } from '../../hooks/app/useVersionCheck';
import UpdateModal from '../../components/auth/UpdateModal';
type SettingsScreenProps = { navigation: any };

// ─── Section Header ───────────────────────────────────────────────────────────
const SectionLabel = ({ label, isDark }: { label: string; isDark: boolean }) => (
  <Text
    style={[styles.sectionLabel, { color: isDark ? '#6B7280' : '#9CA3AF' }]}
    accessibilityRole="header"
  >
    {label}
  </Text>
);

// ─── Row Item ─────────────────────────────────────────────────────────────────
interface RowProps {
  icon: string;
  iconColor: string;
  label: string;
  sublabel?: string;
  onPress: () => void;
  isDark: boolean;
  destructive?: boolean;
  hideChevron?: boolean;
}

const SettingsRow = ({
  icon,
  iconColor,
  label,
  sublabel,
  onPress,
  isDark,
  destructive = false,
  hideChevron = false,
}: RowProps) => {
  const bg = isDark ? '#1F2937' : '#FFFFFF';
  const border = isDark ? '#374151' : '#F3F4F6';
  const textColor = destructive ? '#EF4444' : isDark ? '#F9FAFB' : '#111827';
  const subColor = isDark ? '#6B7280' : '#9CA3AF';
  const iconBg = destructive
    ? 'rgba(239,68,68,0.12)'
    : isDark
    ? '#374151'
    : '#F3F4F6';

  return (
    <TouchableOpacity
      activeOpacity={0.6}
      onPress={onPress}
      style={[styles.row, { backgroundColor: bg, borderColor: border }]}
      accessibilityRole="button"
      accessibilityLabel={sublabel ? `${label}. ${sublabel}` : label}
      accessibilityHint={
        destructive
          ? 'Signs you out of your account'
          : `Opens ${label}`
      }
    >
      <View
        style={[styles.iconWrap, { backgroundColor: iconBg }]}
        accessible={false}
      >
        <MaterialCommunityIcon
          name={icon as any}
          size={22}
          color={destructive ? '#EF4444' : iconColor}
          accessible={false}
        />
      </View>

      <View style={styles.rowText}>
        <Text style={[styles.rowLabel, { color: textColor }]}>
          {label}
        </Text>
        {sublabel ? (
          <Text style={[styles.rowSublabel, { color: subColor }]}>
            {sublabel}
          </Text>
        ) : null}
      </View>

      {!hideChevron && (
        <MaterialIcons
          name="chevron-right"
          size={24}
          color={subColor}
          accessible={false}
        />
      )}
    </TouchableOpacity>
  );
};

// ─── Main Screen ──────────────────────────────────────────────────────────────
const SettingsScreen = ({ navigation }: SettingsScreenProps) => {
  const { themePreference, setThemePreference } = usePreferences();
  // The screen's own chrome follows the resolved theme; high contrast
  // renders with the dark branch (true pitch-black surfaces come from
  // the provider themes and the article reader, not these rows).
  const systemScheme = useColorScheme();
  const isDark = resolveThemeMode(themePreference, systemScheme) !== 'light';
  const { isConnected } = useAppSelector((state: any) => state.network);
  const { currentLanguage, setLanguage, supportedLanguages, t } = useTranslation();
  const [languageModalVisible, setLanguageModalVisible] = useState(false);
  const [themeModalVisible, setThemeModalVisible] = useState(false);
  const [showHipaaModal, setShowHipaaModal] = useState(false);
  const {
    visible: updateModalVisible,
    storeUrl,
    currentVersion,
    latestVersion,
    isMandatory,
    checkForUpdate,
    dismissUpdate,
  } = useVersionCheck({ autoCheck: false });

  const currentLangInfo = supportedLanguages.find(
    (l) => l.code === currentLanguage || l.bcp47 === currentLanguage,
  );

  const bg = isDark ? '#111827' : '#F9FAFB';
  const headerBg = isDark ? '#1F2937' : '#FFFFFF';
  const headerBorder = isDark ? '#374151' : '#E5E7EB';
  const headerText = isDark ? '#F9FAFB' : '#111827';

  const go = (screen: any, params?: any) => {
    if (!isConnected) {
      Snackbar.show({
        text: t('settings.checkConnection'),
        duration: Snackbar.LENGTH_SHORT,
      });
      return;
    }
    // SettingsScreen lives inside the Tab navigator, so we must bubble up
    // to the parent Stack navigator to reach stack-only screens.
    const stackNav = navigation.getParent() ?? navigation;
    (stackNav as any).navigate(screen, params);
  };

  const handleLogout = () => {
    Alert.alert(t('settings.signOut'), t('settings.signOutConfirm'), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('settings.signOut'),
        style: 'destructive',
        onPress: () => {
          const stackNav = navigation.getParent() ?? navigation;
          (stackNav as any).navigate('LogoutScreen', {
            profile_image: '',
            username: '',
          });
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: bg }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />

      {/* ── Header ── */}
      <View
        style={[
          styles.header,
          {
            backgroundColor: headerBg,
            borderBottomColor: headerBorder,
          },
        ]}
      >
        <Text
          style={[styles.headerTitle, { color: headerText }]}
          accessibilityRole="header"
        >
          {t('settings.title')}
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* ── ACCOUNT ── */}
        <SectionLabel label={t('settings.account')} isDark={isDark} />
        <View style={styles.group}>
          <SettingsRow
            icon="account-edit-outline"
            iconColor={PRIMARY_COLOR}
            label={t('settings.profile')}
            sublabel={t('settings.profileSub')}
            onPress={() => go('ProfileEditScreen')}
            isDark={isDark}
          />
          <View
            style={[
              styles.divider,
              { backgroundColor: isDark ? '#374151' : '#F3F4F6' },
            ]}
            accessible={false}
          />
          <SettingsRow
            icon="bell-outline"
            iconColor="#8B5CF6"
            label={t('settings.notifications')}
            sublabel={t('settings.notificationsSub')}
            onPress={() => go('NotificationPreferencesScreen')}
            isDark={isDark}
          />
          <View
            style={[
              styles.divider,
              { backgroundColor: isDark ? '#374151' : '#F3F4F6' },
            ]}
            accessible={false}
          />
          <SettingsRow
            icon="view-dashboard"
            iconColor={PRIMARY_COLOR}
            label={t('settings.workspace')}
            sublabel={t('settings.workspaceSub')}
            onPress={() => go('OverviewScreen')}
            isDark={isDark}
          />
        </View>

        {/* ── PREFERENCES ── */}
        <SectionLabel label={t('settings.preferences')} isDark={isDark} />
        <View style={styles.group}>
          <SettingsRow
            icon="translate"
            iconColor="#3B82F6"
            label={t('settings.appLanguage')}
            sublabel={currentLangInfo ? `${currentLangInfo.nativeName} (${currentLangInfo.name})` : 'English'}
            onPress={() => setLanguageModalVisible(true)}
            isDark={isDark}
          />
          <View
            style={[
              styles.divider,
              { backgroundColor: isDark ? '#374151' : '#F3F4F6' },
            ]}
            accessible={false}
          />
          <SettingsRow
            icon="theme-light-dark"
            iconColor="#F59E0B"
            label={t('settings.theme')}
            sublabel={t(`settings.theme_${themePreference}`)}
            onPress={() => setThemeModalVisible(true)}
            isDark={isDark}
          />
        </View>

        {/* ── CONTENT ── */}
        <SectionLabel label={t('settings.content')} isDark={isDark} />
        <View style={styles.group}>
          <SettingsRow
            icon="chart-line"
            iconColor="#10B981"
            label={t('settings.activityInsight')}
            sublabel={t('settings.activityInsightSub')}
            onPress={() => go('InsightScreen')}
            isDark={isDark}
          />
          <View
            style={[
              styles.divider,
              { backgroundColor: isDark ? '#374151' : '#F3F4F6' },
            ]}
            accessible={false}
          />
          <SettingsRow
            icon="file-document-outline"
            iconColor="#3B82F6"
            label={t('settings.myPosts')}
            sublabel={t('settings.myPostsSub')}
            onPress={() => go('ContentListScreen', { type: 'articles' })}
            isDark={isDark}
          />
          <View
            style={[
              styles.divider,
              { backgroundColor: isDark ? '#374151' : '#F3F4F6' },
            ]}
            accessible={false}
          />
          <SettingsRow
            icon="history"
            iconColor="#6366F1"
            label={t('settings.readingHistory')}
            sublabel={t('settings.readingHistorySub')}
            onPress={() => go('ReadingHistoryScreen')}
            isDark={isDark}
          />
          <View
            style={[
              styles.divider,
              { backgroundColor: isDark ? '#374151' : '#F3F4F6' },
            ]}
            accessible={false}
          />
          <SettingsRow
            icon="map-marker-radius-outline"
            iconColor="#10B981"
            label={t('settings.nearbyEvents')}
            sublabel={t('settings.nearbyEventsSub')}
            onPress={() => go('NearbyHealthEventsScreen')}
            isDark={isDark}
          />
        </View>

        {/* ── LEGAL & PRIVACY ── */}
        <SectionLabel label={t('settings.legal')} isDark={isDark} />
        <View style={styles.group}>
          <SettingsRow
            icon="shield-check-outline"
            iconColor="#10B981"
            label={t('settings.privacyPolicy')}
            sublabel={t('settings.privacyPolicySub')}
            onPress={() => go('Privacy')}
            isDark={isDark}
          />
          <View
            style={[
              styles.divider,
              { backgroundColor: isDark ? '#374151' : '#F3F4F6' },
            ]}
            accessible={false}
          />
          <SettingsRow
            icon="shield-account"
            iconColor="#10B981"
            label="HIPAA Compliance & Health Privacy"
            sublabel="ePHI protection, Safe Harbor, and data export"
            onPress={() => setShowHipaaModal(true)}
            isDark={isDark}
          />
          <View
            style={[
              styles.divider,
              { backgroundColor: isDark ? '#374151' : '#F3F4F6' },
            ]}
            accessible={false}
          />
          <SettingsRow
            icon="book-open-outline"
            iconColor="#3B82F6"
            label={t('settings.communityGuidelines')}
            onPress={() => go('CommunityGuidelines')}
            isDark={isDark}
          />
          <View
            style={[
              styles.divider,
              { backgroundColor: isDark ? '#374151' : '#F3F4F6' },
            ]}
            accessible={false}
          />
          <SettingsRow
            icon="source-branch"
            iconColor="#6366F1"
            label={t('settings.openSource')}
            onPress={() => go('OpenSourcePage')}
            isDark={isDark}
          />
        </View>

        {/* ── ABOUT ── */}
        <SectionLabel label={t('settings.about')} isDark={isDark} />
        <View style={styles.group}>
          <SettingsRow
            icon="hospital-box-outline"
            iconColor={PRIMARY_COLOR}
            label={t('settings.aboutApp')}
            sublabel={t('settings.aboutAppSub')}
            onPress={() => go('AboutScreen')}
            isDark={isDark}
          />
          <SettingsRow
            icon="cellphone-arrow-down"
            iconColor="#10B981"
            label={t('settings.checkForUpdates')}
            sublabel={`${t('settings.checkForUpdatesSub')} (v${currentVersion})`}
            onPress={() => checkForUpdate({ isManual: true })}
            isDark={isDark}
          />
        </View>

        {/* ── RESPECT GIVER ── */}
        <SectionLabel label={t('settings.respectGiver')} isDark={isDark} />
        <View style={styles.group}>
          <SettingsRow
            icon="shield-star-outline"
            iconColor="#C084FC"
            label={t('settings.moumitaDebnath')}
            sublabel={t('settings.moumitaSub')}
            onPress={() => go('RespectGiverScreen')}
            isDark={isDark}
          />
        </View>

        {/* ── DANGER ZONE ── */}
        <SectionLabel label={t('settings.session')} isDark={isDark} />
        <View style={styles.group}>
          <SettingsRow
            icon="logout-variant"
            iconColor="#EF4444"
            label={t('settings.signOut')}
            onPress={handleLogout}
            isDark={isDark}
            destructive
          />
        </View>

        {/* ── Privacy Pledge Card ── */}
        <View
          style={{
            marginHorizontal: 16,
            marginTop: 20,
            padding: 14,
            borderRadius: 14,
            borderWidth: 1,
            backgroundColor: isDark ? '#1E293B' : '#F0FDF4',
            borderColor: isDark ? '#334155' : '#BBF7D0',
            alignItems: 'center',
          }}>
          <Text
            style={{
              fontSize: 12,
              fontWeight: '700',
              color: isDark ? '#34D399' : '#059669',
              marginBottom: 4,
              letterSpacing: 0.5,
            }}>
            OUR PRIVACY PLEDGE
          </Text>
          <Text
            style={{
              fontSize: 12,
              lineHeight: 18,
              textAlign: 'center',
              color: isDark ? '#94A3B8' : '#374151',
            }}>
            Privacy First: Zero Trackers · No Ads · 100% Offline-Ready · We never profile or sell your health data.
          </Text>
        </View>

        {/* ── Footer note ── */}
        <Text
          style={[
            styles.footer,
            { color: isDark ? '#4B5563' : '#9CA3AF' },
          ]}
        >
          {t('settings.footer')}
        </Text>
      </ScrollView>

      <Modal
        visible={languageModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setLanguageModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalSheet,
              { backgroundColor: isDark ? '#1F2937' : '#FFFFFF' },
            ]}
          >
            <View
              style={[
                styles.modalHeader,
                { borderBottomColor: isDark ? '#374151' : '#E5E7EB' },
              ]}
            >
              <Text
                style={[
                  styles.modalTitle,
                  { color: isDark ? '#F9FAFB' : '#111827' },
                ]}
              >
                {t('settings.selectLanguage')}
              </Text>
              <TouchableOpacity
                onPress={() => setLanguageModalVisible(false)}
                accessibilityRole="button"
                accessibilityLabel="Close language selector"
              >
                <MaterialIcons
                  name="close"
                  size={24}
                  color={isDark ? '#9CA3AF' : '#6B7280'}
                />
              </TouchableOpacity>
            </View>

            <ScrollView
              style={{ maxHeight: hp(50) }}
              showsVerticalScrollIndicator={false}
            >
              {supportedLanguages.map((lang) => {
                const isSelected =
                  currentLanguage === lang.code || currentLanguage === lang.bcp47;
                return (
                  <TouchableOpacity
                    key={lang.code}
                    onPress={async () => {
                      await setLanguage(lang.code);
                      setLanguageModalVisible(false);
                      Snackbar.show({
                        text: `Language switched to ${lang.nativeName}`,
                        duration: Snackbar.LENGTH_SHORT,
                      });
                    }}
                    style={[
                      styles.languageItem,
                      {
                        backgroundColor: isSelected
                          ? isDark
                            ? 'rgba(59, 130, 246, 0.2)'
                            : '#EFF6FF'
                          : 'transparent',
                        borderBottomColor: isDark ? '#374151' : '#F3F4F6',
                      },
                    ]}
                    accessibilityRole="button"
                    accessibilityLabel={`Choose ${lang.nativeName} (${lang.name})`}
                  >
                    <View style={styles.langNameWrap}>
                      <Text
                        style={[
                          styles.langNative,
                          {
                            color: isSelected
                              ? PRIMARY_COLOR
                              : isDark
                              ? '#F9FAFB'
                              : '#111827',
                            fontWeight: isSelected ? '700' : '500',
                          },
                        ]}
                      >
                        {lang.nativeName}
                      </Text>
                      <Text
                        style={[
                          styles.langEn,
                          { color: isDark ? '#9CA3AF' : '#6B7280' },
                        ]}
                      >
                        {lang.name}
                      </Text>
                    </View>
                    {isSelected && (
                      <MaterialIcons
                        name="check-circle"
                        size={22}
                        color={PRIMARY_COLOR}
                      />
                    )}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Modal>

      <Modal
        visible={themeModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setThemeModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalSheet,
              { backgroundColor: isDark ? '#1F2937' : '#FFFFFF' },
            ]}
          >
            <View
              style={[
                styles.modalHeader,
                { borderBottomColor: isDark ? '#374151' : '#E5E7EB' },
              ]}
            >
              <Text
                style={[
                  styles.modalTitle,
                  { color: isDark ? '#F9FAFB' : '#111827' },
                ]}
              >
                {t('settings.selectTheme')}
              </Text>
              <TouchableOpacity
                onPress={() => setThemeModalVisible(false)}
                accessibilityRole="button"
                accessibilityLabel="Close theme selector"
              >
                <MaterialIcons
                  name="close"
                  size={24}
                  color={isDark ? '#9CA3AF' : '#6B7280'}
                />
              </TouchableOpacity>
            </View>

            <ScrollView
              style={{ maxHeight: hp(50) }}
              showsVerticalScrollIndicator={false}
            >
              {THEME_PREFERENCES.map(option => {
                const isSelected = themePreference === option;
                return (
                  <TouchableOpacity
                    key={option}
                    onPress={async () => {
                      await setThemePreference(option);
                      setThemeModalVisible(false);
                      Snackbar.show({
                        text: `Theme switched to ${t(`settings.theme_${option}`)}`,
                        duration: Snackbar.LENGTH_SHORT,
                      });
                    }}
                    style={[
                      styles.languageItem,
                      {
                        backgroundColor: isSelected
                          ? isDark
                            ? 'rgba(59, 130, 246, 0.2)'
                            : '#EFF6FF'
                          : 'transparent',
                        borderBottomColor: isDark ? '#374151' : '#F3F4F6',
                      },
                    ]}
                    accessibilityRole="button"
                    accessibilityLabel={`Choose ${t(`settings.theme_${option}`)} theme`}
                  >
                    <View style={styles.langNameWrap}>
                      <Text
                        style={[
                          styles.langNative,
                          {
                            color: isSelected
                              ? PRIMARY_COLOR
                              : isDark
                              ? '#F9FAFB'
                              : '#111827',
                            fontWeight: isSelected ? '700' : '500',
                          },
                        ]}
                      >
                        {t(`settings.theme_${option}`)}
                      </Text>
                      <Text
                        style={[
                          styles.langEn,
                          { color: isDark ? '#9CA3AF' : '#6B7280' },
                        ]}
                      >
                        {t(`settings.theme_${option}Sub`)}
                      </Text>
                    </View>
                    {isSelected && (
                      <MaterialIcons
                        name="check-circle"
                        size={22}
                        color={PRIMARY_COLOR}
                      />
                    )}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Modal>

      <HipaaComplianceModal
        visible={showHipaaModal}
        onClose={() => setShowHipaaModal(false)}
      />

      <UpdateModal
        visible={updateModalVisible}
        storeUrl={storeUrl}
        currentVersion={currentVersion}
        latestVersion={latestVersion}
        isMandatory={isMandatory}
        onClose={dismissUpdate}
      />
    </SafeAreaView>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: wp(4),
    paddingVertical: hp(1.5),
    borderBottomWidth: 1,
  },
  backBtn: {
    width: wp(10),
    height: wp(10),
    borderRadius: wp(5),
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: fp(5.5),
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  scroll: {
    paddingHorizontal: wp(4),
    paddingTop: hp(2),
    paddingBottom: hp(8),
  },
  sectionLabel: {
    fontSize: fp(3.2),
    fontWeight: '700',
    letterSpacing: 0.8,
    marginTop: hp(2),
    marginBottom: hp(0.8),
    marginLeft: wp(1),
  },
  group: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: hp(0.5),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp(1.8),
    paddingHorizontal: wp(4),
    borderWidth: 0,
  },
  divider: {
    height: 1,
    marginLeft: wp(16),
  },
  iconWrap: {
    width: wp(10),
    height: wp(10),
    borderRadius: wp(3),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: wp(3.5),
  },
  rowText: {
    flex: 1,
  },
  rowLabel: {
    fontSize: fp(4.2),
    fontWeight: '600',
  },
  rowSublabel: {
    fontSize: fp(3.2),
    marginTop: 2,
  },
  footer: {
    textAlign: 'center',
    fontSize: fp(3),
    marginTop: hp(2),
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 16,
    paddingBottom: hp(4),
    paddingHorizontal: wp(5),
    maxHeight: hp(70),
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  modalTitle: {
    fontSize: fp(4.5),
    fontWeight: '700',
  },
  languageItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderBottomWidth: 1,
    marginTop: 4,
  },
  langNameWrap: {
    flexDirection: 'column',
  },
  langNative: {
    fontSize: fp(4),
  },
  langEn: {
    fontSize: fp(3.2),
    marginTop: 2,
  },
});