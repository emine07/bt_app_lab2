import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { GlassCard } from './GlassCard';
import { GlassTheme } from '../constants/glassTheme';
import { FilterType } from '../types/todo';

interface GlassEmptyStateProps {
  filter: FilterType;
}

export const GlassEmptyState: React.FC<GlassEmptyStateProps> = ({ filter }) => {
  const getMessage = () => {
    switch (filter) {
      case 'active':
        return {
          icon: 'check-circle' as const,
          title: 'Tüm Görevler Bitti!',
          subtitle: 'Bekleyen herhangi bir göreviniz kalmadı. Keyfinize bakın!',
        };
      case 'completed':
        return {
          icon: 'award' as const,
          title: 'Henüz Tamamlanan Yok',
          subtitle: 'Görevleri tamamladıkça burada listelenecek.',
        };
      default:
        return {
          icon: 'inbox' as const,
          title: 'Henüz Görev Yok',
          subtitle: 'Aşağıdaki ekleme alanını kullanarak ilk görevinizi oluşturun.',
        };
    }
  };

  const info = getMessage();

  return (
    <View style={styles.container}>
      <GlassCard style={styles.card} intensity={15}>
        <View style={styles.iconCircle}>
          <Feather name={info.icon} size={28} color={GlassTheme.colors.accent} />
        </View>
        <Text style={styles.title}>{info.title}</Text>
        <Text style={styles.subtitle}>{info.subtitle}</Text>
      </GlassCard>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginTop: 40,
    alignItems: 'center',
  },
  card: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 20,
    borderRadius: GlassTheme.radius.xl,
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(168, 85, 247, 0.15)',
    borderColor: 'rgba(168, 85, 247, 0.35)',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    color: GlassTheme.colors.textPrimary,
    marginBottom: 6,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    color: GlassTheme.colors.textMuted,
    textAlign: 'center',
    lineHeight: 18,
    maxWidth: 260,
  },
});
