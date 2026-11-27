import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GlassCard } from './GlassCard';
import { GlassTheme } from '../constants/glassTheme';
import { TodoStats } from '../types/todo';

interface GlassHeaderProps {
  stats: TodoStats;
}

export const GlassHeader: React.FC<GlassHeaderProps> = ({ stats }) => {
  // Format today's date in Turkish
  const formattedDate = React.useMemo(() => {
    const now = new Date();
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    };
    return now.toLocaleDateString('tr-TR', options);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.titleRow}>
        <View>
          <Text style={styles.subheading}>{formattedDate}</Text>
          <Text style={styles.heading}>Görevlerim</Text>
        </View>

        {/* Small glass counter pill */}
        <View style={styles.countPill}>
          <Text style={styles.countNumber}>{stats.active}</Text>
          <Text style={styles.countLabel}>kalan</Text>
        </View>
      </View>

      {/* Glass Progress Card */}
      <GlassCard style={styles.progressCard} intensity={GlassTheme.blur.header}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressTitle}>Günün İlerlemesi</Text>
          <Text style={styles.progressPercent}>{stats.completionRate}%</Text>
        </View>

        {/* Progress track */}
        <View style={styles.progressBarTrack}>
          <View
            style={[
              styles.progressBarFill,
              { width: `${Math.max(stats.completionRate, 3)}%` },
            ]}
          />
        </View>

        <View style={styles.statsFooter}>
          <Text style={styles.statsText}>
            Tamamlanan: <Text style={styles.statsHighlight}>{stats.completed}</Text> / {stats.total}
          </Text>
          {stats.completionRate === 100 && stats.total > 0 && (
            <Text style={styles.congratsText}>Tüm görevler bitti! 🎉</Text>
          )}
        </View>
      </GlassCard>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  subheading: {
    fontSize: 13,
    textTransform: 'capitalize',
    letterSpacing: 0.5,
    color: GlassTheme.colors.textMuted,
    marginBottom: 2,
    fontWeight: '500',
  },
  heading: {
    fontSize: 32,
    fontWeight: '700',
    color: GlassTheme.colors.textPrimary,
    letterSpacing: -0.5,
  },
  countPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: GlassTheme.radius.pill,
    backgroundColor: GlassTheme.glass.pillBg,
    borderColor: GlassTheme.glass.pillBorder,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countNumber: {
    fontSize: 17,
    fontWeight: '700',
    color: GlassTheme.colors.accent,
  },
  countLabel: {
    fontSize: 10,
    color: GlassTheme.colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  progressCard: {
    marginTop: 4,
    marginBottom: 8,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  progressTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: GlassTheme.colors.textSecondary,
  },
  progressPercent: {
    fontSize: 15,
    fontWeight: '700',
    color: GlassTheme.colors.accentCyan,
  },
  progressBarTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
    backgroundColor: GlassTheme.colors.accentGlow,
  },
  statsFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  statsText: {
    fontSize: 12,
    color: GlassTheme.colors.textMuted,
  },
  statsHighlight: {
    color: GlassTheme.colors.white,
    fontWeight: '600',
  },
  congratsText: {
    fontSize: 12,
    color: GlassTheme.colors.success,
    fontWeight: '600',
  },
});
