import React, {useEffect, useState} from 'react';
import { View,
  Text,
  StyleSheet,
  TouchableOpacity,
   ScrollView ,
  Alert,
   TextInput ,
  } from 'react-native';
import {useQueryClient} from '@tanstack/react-query';

import Snackbar from 'react-native-snackbar';
import {useAppSelector} from '../../store/hooks';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import {ON_PRIMARY_COLOR, PRIMARY_COLOR} from '../../lib/ui/Theme';
import {fp, hp, wp} from '../../lib/ui/Metric';
import {Category, NotificationPreferencesScreenProp} from '../../schemas/type';
import {useGetCategories} from '../../hooks/article/useGetArticleTags';
import {useGetNotificationPreferences} from '../../hooks/notification/useGetNotificationPreferences';
import {useUpdateNotificationPreferences} from '../../hooks/notification/useUpdateNotificationPreferences';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import {StatusBar} from 'expo-status-bar';
import {SafeAreaView, useSafeAreaInsets} from 'react-native-safe-area-context';

const useSafeTopInset = (): number => {
  try {
    return useSafeAreaInsets().top;
  } catch {
    return 0;
  }
};

const NotificationPreferencesScreen = ({
  navigation,
}: NotificationPreferencesScreenProp) => {
  const queryClient = useQueryClient();
  const {isConnected} = useAppSelector((state: any) => state.network);
  const {isGuest} = useAppSelector((state: any) => state.user);
  const topInset = useSafeTopInset();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch all article tags
  const {data: categories, isLoading: tagsLoading} =
    useGetCategories(isConnected);

  // Fetch the user's saved preferences
  const {data: preferencesData, isLoading: prefsLoading} =
    useGetNotificationPreferences(isConnected);

  // Mutation to save
  const {mutate: updatePreferences, isPending: isSaving} =
    useUpdateNotificationPreferences();

  // Pre-fill selections once both data sets are ready
  useEffect(() => {
    if (preferencesData) {
      // Support both { preferences: { contentClusters: [] } } and { contentClusters: [] }
      const clusters =
        preferencesData.preferences?.contentClusters ||
        preferencesData.contentClusters;

      if (Array.isArray(clusters)) {
        setSelectedIds(clusters.map(cluster => cluster._id));
      }
    }
  }, [preferencesData]);

  const filteredCategories = (categories ?? []).filter((tag: Category) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase().trim();
    const nameMatch = tag.name?.toLowerCase().includes(query);
    const titleMatch = (tag as any).title?.toLowerCase().includes(query);
    const keywordsMatch = Array.isArray((tag as any).keywords)
      ? (tag as any).keywords.some((kw: string) => kw?.toLowerCase().includes(query))
      : typeof (tag as any).keywords === 'string'
      ? (tag as any).keywords.toLowerCase().includes(query)
      : false;
      
    return nameMatch || titleMatch || keywordsMatch;
  });

  const toggleTag = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id],
    );
  };

  // Whether a search filter is currently narrowing the visible list
  const isFiltering = searchQuery.trim().length > 0;

  // Clear only what's currently visible when filtering, so hidden
  // selections outside the filtered view are never silently dropped.
  const handleClearAll = () => {
    if (isFiltering) {
      const visibleIds = new Set(filteredCategories.map(t => t._id));
      setSelectedIds(prev => prev.filter(id => !visibleIds.has(id)));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSave = () => {
    if (isGuest) {
      navigation.navigate('GuestPlaceholderScreen', {
        title: 'Sign In Required',
        description: 'Please sign in to save your notification preferences.',
        iconName: 'bell-cog-outline',
      });
      return;
    }

    if (!isConnected) {
      Snackbar.show({
        text: 'Please check your internet connection!',
        duration: Snackbar.LENGTH_SHORT,
      });
      return;
    }

    const existingClusters =
      preferencesData?.preferences?.contentClusters ||
      preferencesData?.contentClusters ||
      [];
    const categoryMap = new Map<string, Category>();
    if (Array.isArray(existingClusters)) {
      existingClusters.forEach((cluster: Category) => {
        if (cluster?._id) {
          categoryMap.set(cluster._id, cluster);
        }
      });
    }
    (categories ?? []).forEach((cat: Category) => {
      if (cat?._id) {
        categoryMap.set(cat._id, cat);
      }
    });

    const payload = selectedIds
      .map(id => categoryMap.get(id))
      .filter((cat): cat is Category => Boolean(cat));

    updatePreferences(
      {contentClusters: payload},
      {
        onSuccess: () => {
          queryClient.invalidateQueries({
            queryKey: ['notification-preferences'],
          });
          Snackbar.show({
            text: '✓ Notification preferences saved!',
            duration: Snackbar.LENGTH_SHORT,
          });
        },
        onError: err => {
          console.error('Preferences update error:', err);
          Alert.alert(
            'Save Failed',
            'Could not update your preferences. Please try again.',
          );
        },
      },
    );
  };

  const isLoading = tagsLoading || prefsLoading;

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <StatusBar style="light" />
      {/* Header banner */}
      <View
        style={[styles.headerBanner, {paddingTop: Math.max(topInset, 14) + 10}]}
        accessibilityRole="header">
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
          accessibilityLabel="Go back">
          <MaterialCommunityIcons name="arrow-left" size={24} color="white" />
        </TouchableOpacity>
        <MaterialCommunityIcons
          name="bell-cog-outline"
          size={30}
          color="white"
          accessible={false}
        />
        <View style={styles.headerTextContainer}>
          <Text style={styles.headerTitle}>Content Interests</Text>
          <Text style={styles.headerSubtitle}>
            Choose topics to receive personalised notifications
          </Text>
        </View>
      </View>

      {isLoading ? (
        <View style={styles.loaderContainer}>
          <LoadingSpinner text="Loading preferences..." />
        </View>
      ) : (
        <>
          <View style={styles.searchContainer}>
            <View style={styles.searchBar}>
              <MaterialCommunityIcons
                name="magnify"
                size={20}
                color="#9ca3af"
                style={styles.searchIcon}
                accessible={false}
              />
              <TextInput
                style={styles.searchInput}
                placeholder="Search preferences..."
                placeholderTextColor="#9ca3af"
                value={searchQuery}
                onChangeText={setSearchQuery}
                autoCapitalize="none"
                autoCorrect={false}
                accessibilityRole="search"
                accessibilityLabel="Search preferences"
                accessibilityHint="Enter a keyword to filter notification topics"
                testID="search-input"
              />
              {searchQuery.length > 0 && (
                <TouchableOpacity
                  onPress={() => setSearchQuery('')}
                  accessibilityLabel="Clear search text"
                  accessibilityHint="Clears the current search"
                  accessibilityRole="button"
                  style={styles.clearButton}
                  testID="clear-search-button">
                  <MaterialCommunityIcons
                    name="close-circle"
                    size={18}
                    color="#9ca3af"
                    accessible={false}
                  />
                </TouchableOpacity>
              )}
            </View>
          </View>

          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}>
            {filteredCategories.length > 0 ? (
              <>
                <Text style={styles.sectionLabel}>Select all that apply</Text>

                <View style={styles.chipsContainer}>
                  {filteredCategories.map((tag: Category) => {
                    const isSelected = selectedIds.includes(tag._id);
                    return (
                      <TouchableOpacity
                        key={tag._id}
                        style={[
                          styles.chip,
                          isSelected && styles.chipSelected,
                        ]}
                        activeOpacity={0.75}
                        onPress={() => toggleTag(tag._id)}
                        accessibilityRole="checkbox"
                        accessibilityLabel={tag.name}
                        accessibilityHint={
                          isSelected
                            ? `Deselect ${tag.name}`
                            : `Select ${tag.name}`
                        }
                        accessibilityState={{checked: isSelected}}>
                        {isSelected && (
                          <MaterialCommunityIcons
                            name="check-circle"
                            size={16}
                            color="white"
                            style={styles.chipIcon}
                            accessible={false}
                          />
                        )}
                        <Text
                          style={[
                            styles.chipText,
                            isSelected && styles.chipTextSelected,
                          ]}>
                          {tag.name}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                {/* Select All / Clear All */}
                <View style={styles.bulkActionsRow}>
                  <TouchableOpacity
                    style={styles.bulkBtn}
                    onPress={() => {
                      const visibleIds = (filteredCategories ?? []).map(t => t._id);
                      setSelectedIds(prev => Array.from(new Set([...prev, ...visibleIds])));
                    }}
                    accessibilityRole="button"
                    accessibilityLabel="Select all visible preferences"
                    accessibilityHint={
                      isFiltering
                        ? 'Selects all currently visible notification topics'
                        : 'Selects all notification topics'
                    }>
                    <Text style={styles.bulkBtnText}>Select All</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.bulkBtn, styles.bulkBtnClear]}
                    onPress={handleClearAll}
                    accessibilityRole="button"
                    accessibilityLabel={
                      isFiltering
                        ? 'Clear all visible preferences'
                        : 'Clear all preferences'
                    }
                    accessibilityHint={
                      isFiltering
                        ? 'Deselects all currently visible notification topics'
                        : 'Deselects all notification topics'
                    }
                    testID="clear-all-button">
                    <Text style={[styles.bulkBtnText, {color: '#6b7280'}]}>
                      {isFiltering ? 'Clear Visible' : 'Clear All'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </>
            ) : (
              <View style={styles.emptyStateContainer} testID="empty-state">
                <MaterialCommunityIcons
                  name="magnify-close"
                  size={48}
                  color="#9ca3af"
                  style={styles.emptyStateIcon}
                  accessible={false}
                />
                <Text style={styles.emptyStateTitle}>No preferences found</Text>
                <Text style={styles.emptyStateSubtitle}>
                  Try searching with a different keyword
                </Text>
              </View>
            )}

            <Text style={styles.helperText}>
              You will receive push notifications and emails for new articles
              in the topics you select.{'\n'}Health articles are always
              broadcast to everyone.
            </Text>
          </ScrollView>

          {/* Save button */}
          <View style={styles.saveContainer}>
            <TouchableOpacity
              style={[styles.saveBtn, isSaving && styles.saveBtnDisabled]}
              onPress={handleSave}
              disabled={isSaving}
              activeOpacity={0.85}
              accessibilityRole="button"
              accessibilityLabel="Save notification preferences"
              accessibilityHint="Saves your selected notification topics"
              accessibilityState={{disabled: isSaving}}>
              {isSaving ? (
                <LoadingSpinner size="small" color="white" />
              ) : (
                <Text style={styles.saveBtnText}>Save Preferences</Text>
              )}
            </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>
  );
};

export default NotificationPreferencesScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: ON_PRIMARY_COLOR,
  },
  headerBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#000A60',
    paddingHorizontal: wp(4),
    paddingVertical: hp(2.5),
    gap: wp(2.5),
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 2,
  },
  headerTextContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: hp(1),
    paddingHorizontal: wp(1),
  },
  headerTitle: {
    color: 'white',
    fontSize: fp(6),
    fontWeight: '700',
    letterSpacing: 0.3,
    paddingTop: wp(2)
  },
  headerSubtitle: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 12,
    marginTop: 2,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingHorizontal: wp(4),
    paddingTop: hp(2),
    paddingBottom: hp(4),
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6b7280',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: hp(2),
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: wp(3.5),
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp(1.2),
    paddingHorizontal: wp(4),
    borderRadius: 100,
    borderWidth: 1.5,
    borderColor: PRIMARY_COLOR,
    backgroundColor: 'white',
    shadowColor: PRIMARY_COLOR,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  chipSelected: {
    backgroundColor: PRIMARY_COLOR,
    borderColor: PRIMARY_COLOR,
    elevation: 4,
    shadowOpacity: 0.25,
  },
  chipIcon: {
    marginRight: 5,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
    color: PRIMARY_COLOR,
  },
  chipTextSelected: {
    color: 'white',
  },
  bulkActionsRow: {
    flexDirection: 'row',
    gap: wp(3),
    marginTop: hp(3),
  },
  bulkBtn: {
    borderRadius: 8,
    paddingVertical: hp(1),
    paddingHorizontal: wp(4),
    borderWidth: 1,
    borderColor: PRIMARY_COLOR,
    backgroundColor: 'white',
  },
  bulkBtnClear: {
    borderColor: '#d1d5db',
  },
  bulkBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: PRIMARY_COLOR,
  },
  helperText: {
    marginTop: hp(3),
    fontSize: 12.5,
    color: '#9ca3af',
    lineHeight: 18,
    borderLeftWidth: 3,
    borderLeftColor: PRIMARY_COLOR,
    paddingLeft: wp(3),
  },
  saveContainer: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    backgroundColor: ON_PRIMARY_COLOR,
  },
  saveBtn: {
    backgroundColor: '#000A60',
    borderRadius: 12,
    paddingVertical: hp(2),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000A60',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 5,
  },
  saveBtnDisabled: {
    opacity: 0.65,
  },
  saveBtnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  searchContainer: {
    paddingHorizontal: wp(4),
    paddingTop: hp(2),
    paddingBottom: hp(1),
    backgroundColor: ON_PRIMARY_COLOR,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#e5e7eb',
    paddingHorizontal: wp(3),
    height: hp(6),
    minHeight: 44,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  searchIcon: {
    marginRight: wp(2),
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#1f2937',
    paddingVertical: 0,
  },
  clearButton: {
    padding: wp(1),
  },
  emptyStateContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: hp(8),
    paddingHorizontal: wp(6),
  },
  emptyStateIcon: {
    marginBottom: hp(2),
  },
  emptyStateTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#374151',
    textAlign: 'center',
    marginBottom: hp(1),
  },
  emptyStateSubtitle: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
  },
});