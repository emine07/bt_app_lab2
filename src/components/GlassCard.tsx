import React from 'react';
import { StyleSheet, View, ViewStyle, StyleProp, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { GlassTheme } from '../constants/glassTheme';

interface GlassCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  intensity?: number;
  tint?: 'dark' | 'light' | 'default';
  active?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  style,
  intensity = GlassTheme.blur.card,
  tint = 'dark',
  active = false,
}) => {
  return (
    <View style={[styles.card, active && styles.cardActive, style]}>
      <BlurView
        intensity={intensity}
        tint={tint}
        style={StyleSheet.absoluteFill}
      />
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: GlassTheme.radius.lg,
    overflow: 'hidden',
    backgroundColor: GlassTheme.glass.cardBg,
    borderColor: GlassTheme.glass.cardBorder,
    borderWidth: 1,
    padding: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.35,
        shadowRadius: 12,
      },
      android: {
        elevation: 6,
      },
      web: {
        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.4)',
        backdropFilter: 'blur(16px)',
      } as any,
    }),
  },
  cardActive: {
    borderColor: GlassTheme.glass.cardBorderActive,
  },
});
