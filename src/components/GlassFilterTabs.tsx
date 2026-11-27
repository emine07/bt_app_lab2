import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { FilterType } from '../types/todo';
import { GlassTheme } from '../constants/glassTheme';

interface GlassFilterTabsProps {
  currentFilter: FilterType;
  onSelectFilter: (filter: FilterType) => void;
  counts: {
    all: number;
    active: number;
    completed: number;
  };
}

export const GlassFilterTabs: React.FC<GlassFilterTabsProps> = ({
  currentFilter,
  onSelectFilter,
  counts,
}) => {
  const tabs: { key: FilterType; label: string; count: number }[] = [
    { key: 'all', label: 'Tümü', count: counts.all },
    { key: 'active', label: 'Bekleyenler', count: counts.active },
    { key: 'completed', label: 'Bitenler', count: counts.completed },
  ];

  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const isActive = currentFilter === tab.key;
        return (
          <TouchableOpacity
            key={tab.key}
            activeOpacity={0.7}
            onPress={() => onSelectFilter(tab.key)}
            style={[
              styles.tabPill,
              isActive ? styles.tabPillActive : styles.tabPillInactive,
            ]}
          >
            <Text
              style={[
                styles.tabLabel,
                isActive ? styles.tabLabelActive : styles.tabLabelInactive,
              ]}
            >
              {tab.label}
            </Text>
            <View
              style={[
                styles.badge,
                isActive ? styles.badgeActive : styles.badgeInactive,
              ]}
            >
              <Text
                style={[
                  styles.badgeText,
                  isActive ? styles.badgeTextActive : styles.badgeTextInactive,
                ]}
              >
                {tab.count}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginVertical: 10,
    gap: 8,
  },
  tabPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: GlassTheme.radius.pill,
    borderWidth: 1,
  },
  tabPillInactive: {
    backgroundColor: GlassTheme.glass.pillBg,
    borderColor: GlassTheme.glass.pillBorder,
  },
  tabPillActive: {
    backgroundColor: GlassTheme.glass.pillActiveBg,
    borderColor: GlassTheme.glass.pillActiveBorder,
  },
  tabLabel: {
    fontSize: 13,
    fontWeight: '500',
    marginRight: 6,
  },
  tabLabelInactive: {
    color: GlassTheme.colors.textMuted,
  },
  tabLabelActive: {
    color: GlassTheme.colors.white,
    fontWeight: '600',
  },
  badge: {
    borderRadius: GlassTheme.radius.pill,
    paddingHorizontal: 6,
    paddingVertical: 1,
  },
  badgeInactive: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  badgeActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  badgeTextInactive: {
    color: GlassTheme.colors.textMuted,
  },
  badgeTextActive: {
    color: GlassTheme.colors.white,
  },
});
