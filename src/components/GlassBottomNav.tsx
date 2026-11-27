import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { GlassCard } from './GlassCard';
import { GlassTheme } from '../constants/glassTheme';
import { useAuth } from '../contexts/AuthContext';

export type AppTab = 'todos' | 'profile';

interface GlassBottomNavProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  pendingCount?: number;
}

export const GlassBottomNav: React.FC<GlassBottomNavProps> = ({
  activeTab,
  onSelectTab,
  pendingCount = 0,
}) => {
  const { user } = useAuth();

  return (
    <View style={styles.container}>
      <GlassCard style={styles.navBar} intensity={GlassTheme.blur.header}>
        {/* Todos Tab */}
        <TouchableOpacity
          style={[
            styles.tabItem,
            activeTab === 'todos' && styles.tabItemActive,
          ]}
          onPress={() => onSelectTab('todos')}
          activeOpacity={0.7}
        >
          <View style={styles.iconContainer}>
            <Feather
              name="check-circle"
              size={20}
              color={
                activeTab === 'todos'
                  ? GlassTheme.colors.white
                  : GlassTheme.colors.textMuted
              }
            />
            {pendingCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{pendingCount}</Text>
              </View>
            )}
          </View>
          <Text
            style={[
              styles.tabLabel,
              activeTab === 'todos' && styles.tabLabelActive,
            ]}
          >
            Görevler
          </Text>
        </TouchableOpacity>

        {/* Profile Tab */}
        <TouchableOpacity
          style={[
            styles.tabItem,
            activeTab === 'profile' && styles.tabItemActive,
          ]}
          onPress={() => onSelectTab('profile')}
          activeOpacity={0.7}
        >
          <View style={styles.iconContainer}>
            <Feather
              name="user"
              size={20}
              color={
                activeTab === 'profile'
                  ? GlassTheme.colors.white
                  : GlassTheme.colors.textMuted
              }
            />
            {user && <View style={styles.onlineDot} />}
          </View>
          <Text
            style={[
              styles.tabLabel,
              activeTab === 'profile' && styles.tabLabelActive,
            ]}
          >
            Profil
          </Text>
        </TouchableOpacity>
      </GlassCard>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingBottom: 14,
    paddingTop: 4,
  },
  navBar: {
    flexDirection: 'row',
    borderRadius: GlassTheme.radius.pill,
    padding: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'space-around',
  },
  tabItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: GlassTheme.radius.pill,
    gap: 8,
  },
  tabItemActive: {
    backgroundColor: GlassTheme.glass.pillActiveBg,
    borderColor: GlassTheme.glass.pillActiveBorder,
    borderWidth: 1,
  },
  iconContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 13,
    color: GlassTheme.colors.textMuted,
    fontWeight: '500',
  },
  tabLabelActive: {
    color: GlassTheme.colors.white,
    fontWeight: '600',
  },
  badge: {
    position: 'absolute',
    top: -6,
    right: -10,
    backgroundColor: GlassTheme.colors.accent,
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: GlassTheme.colors.white,
    fontSize: 10,
    fontWeight: '700',
  },
  onlineDot: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: GlassTheme.colors.success,
    borderWidth: 1,
    borderColor: '#070514',
  },
});
