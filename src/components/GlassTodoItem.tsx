import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { GlassCard } from './GlassCard';
import { TodoItem } from '../types/todo';
import { GlassTheme } from '../constants/glassTheme';

interface GlassTodoItemProps {
  item: TodoItem;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const GlassTodoItem: React.FC<GlassTodoItemProps> = ({
  item,
  onToggle,
  onDelete,
}) => {
  const getCategoryLabel = (category?: string) => {
    switch (category) {
      case 'work':
        return 'İş';
      case 'personal':
        return 'Kişisel';
      case 'creative':
        return 'Yaratıcı';
      default:
        return 'Genel';
    }
  };

  return (
    <View style={styles.container}>
      <GlassCard
        style={[
          styles.card,
          item.completed && styles.cardCompleted,
        ]}
        intensity={item.completed ? 15 : GlassTheme.blur.card}
      >
        <View style={styles.row}>
          {/* Checkbox button */}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => onToggle(item.id)}
            style={[
              styles.checkbox,
              item.completed ? styles.checkboxCompleted : styles.checkboxActive,
            ]}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            {item.completed && (
              <Feather name="check" size={15} color={GlassTheme.colors.white} />
            )}
          </TouchableOpacity>

          {/* Text & Details */}
          <TouchableOpacity
            style={styles.textContainer}
            activeOpacity={0.8}
            onPress={() => onToggle(item.id)}
          >
            <Text
              style={[
                styles.title,
                item.completed && styles.titleCompleted,
              ]}
              numberOfLines={3}
            >
              {item.title}
            </Text>

            <View style={styles.metaRow}>
              <View style={styles.categoryBadge}>
                <Text style={styles.categoryText}>
                  {getCategoryLabel(item.category)}
                </Text>
              </View>
              {item.completed && (
                <Text style={styles.completedLabel}>Tamamlandı ✓</Text>
              )}
            </View>
          </TouchableOpacity>

          {/* Delete Button */}
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={() => onDelete(item.id)}
            style={styles.deleteButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Feather name="trash-2" size={16} color={GlassTheme.colors.danger} />
          </TouchableOpacity>
        </View>
      </GlassCard>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginVertical: 4,
  },
  card: {
    padding: 14,
    borderRadius: GlassTheme.radius.md,
  },
  cardCompleted: {
    backgroundColor: GlassTheme.glass.cardBgCompleted,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 1.5,
  },
  checkboxActive: {
    borderColor: 'rgba(255, 255, 255, 0.45)',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  checkboxCompleted: {
    backgroundColor: GlassTheme.colors.accentGlow,
    borderColor: GlassTheme.colors.accent,
  },
  textContainer: {
    flex: 1,
    paddingRight: 6,
  },
  title: {
    fontSize: 15,
    fontWeight: '500',
    color: GlassTheme.colors.textPrimary,
    lineHeight: 21,
  },
  titleCompleted: {
    color: GlassTheme.colors.textStrikethrough,
    textDecorationLine: 'line-through',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    gap: 8,
  },
  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderColor: 'rgba(255, 255, 255, 0.12)',
    borderWidth: 1,
  },
  categoryText: {
    fontSize: 11,
    color: GlassTheme.colors.textMuted,
    fontWeight: '500',
  },
  completedLabel: {
    fontSize: 11,
    color: GlassTheme.colors.success,
    fontWeight: '500',
  },
  deleteButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: GlassTheme.glass.deleteBtnBg,
    borderColor: GlassTheme.glass.deleteBtnBorder,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
});
