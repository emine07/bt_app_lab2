import React, { useState } from 'react';
import {
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
  Text,
  Keyboard,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { GlassCard } from './GlassCard';
import { GlassTheme } from '../constants/glassTheme';
import { TaskCategory } from '../types/todo';

interface GlassInputBarProps {
  onAdd: (title: string, category: TaskCategory) => void;
}

export const GlassInputBar: React.FC<GlassInputBarProps> = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<TaskCategory>('general');
  const [showCategories, setShowCategories] = useState(false);

  const categories: { key: TaskCategory; label: string }[] = [
    { key: 'general', label: 'Genel' },
    { key: 'work', label: 'İş' },
    { key: 'personal', label: 'Kişisel' },
    { key: 'creative', label: 'Yaratıcı' },
  ];

  const handleSubmit = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed, selectedCategory);
    setText('');
    setShowCategories(false);
    Keyboard.dismiss();
  };

  return (
    <View style={styles.wrapper}>
      {/* Category Selection Drawer */}
      {showCategories && (
        <View style={styles.categoryPicker}>
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.key;
            return (
              <TouchableOpacity
                key={cat.key}
                onPress={() => setSelectedCategory(cat.key)}
                activeOpacity={0.7}
                style={[
                  styles.categoryPill,
                  isSelected && styles.categoryPillSelected,
                ]}
              >
                <Text
                  style={[
                    styles.categoryPillText,
                    isSelected && styles.categoryPillTextSelected,
                  ]}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      {/* Main Glass Input Bar */}
      <GlassCard style={styles.card} intensity={GlassTheme.blur.input}>
        <View style={styles.row}>
          {/* Category Tag Toggle */}
          <TouchableOpacity
            style={[
              styles.categoryToggle,
              showCategories && styles.categoryToggleActive,
            ]}
            onPress={() => setShowCategories(!showCategories)}
            activeOpacity={0.7}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Feather
              name="tag"
              size={17}
              color={showCategories ? GlassTheme.colors.accent : GlassTheme.colors.textMuted}
            />
          </TouchableOpacity>

          {/* Text Input */}
          <TextInput
            style={styles.input}
            placeholder="Yeni bir görev yazın..."
            placeholderTextColor={GlassTheme.colors.textMuted}
            value={text}
            onChangeText={setText}
            onSubmitEditing={handleSubmit}
            returnKeyType="done"
            autoCorrect={false}
          />

          {/* Clear button if text is present */}
          {text.length > 0 && (
            <TouchableOpacity
              onPress={() => setText('')}
              style={styles.clearBtn}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Feather name="x" size={16} color={GlassTheme.colors.textMuted} />
            </TouchableOpacity>
          )}

          {/* Submit Button */}
          <TouchableOpacity
            style={[
              styles.submitButton,
              text.trim().length > 0
                ? styles.submitButtonActive
                : styles.submitButtonDisabled,
            ]}
            onPress={handleSubmit}
            disabled={text.trim().length === 0}
            activeOpacity={0.8}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Feather
              name="arrow-up"
              size={20}
              color={
                text.trim().length > 0
                  ? GlassTheme.colors.white
                  : 'rgba(255, 255, 255, 0.35)'
              }
            />
          </TouchableOpacity>
        </View>
      </GlassCard>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 20,
  },
  card: {
    padding: 8,
    borderRadius: GlassTheme.radius.xl,
    backgroundColor: GlassTheme.glass.inputBg,
    borderColor: GlassTheme.glass.inputBorder,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryToggle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    marginRight: 8,
  },
  categoryToggleActive: {
    backgroundColor: 'rgba(168, 85, 247, 0.25)',
    borderColor: GlassTheme.colors.accent,
    borderWidth: 1,
  },
  categoryPicker: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  categoryPill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: GlassTheme.radius.pill,
    backgroundColor: GlassTheme.glass.pillBg,
    borderColor: GlassTheme.glass.pillBorder,
    borderWidth: 1,
  },
  categoryPillSelected: {
    backgroundColor: GlassTheme.glass.pillActiveBg,
    borderColor: GlassTheme.glass.pillActiveBorder,
  },
  categoryPillText: {
    fontSize: 12,
    color: GlassTheme.colors.textMuted,
  },
  categoryPillTextSelected: {
    color: GlassTheme.colors.white,
    fontWeight: '600',
  },
  input: {
    flex: 1,
    height: 42,
    color: GlassTheme.colors.textPrimary,
    fontSize: 15,
    paddingHorizontal: 8,
  },
  clearBtn: {
    padding: 8,
    marginRight: 4,
  },
  submitButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  submitButtonActive: {
    backgroundColor: GlassTheme.colors.accentGlow,
    borderColor: GlassTheme.colors.accent,
  },
  submitButtonDisabled: {
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
});
