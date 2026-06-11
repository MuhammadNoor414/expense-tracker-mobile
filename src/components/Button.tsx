import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  ViewStyle,
} from 'react-native';
import { colors, radius, spacing } from '@/theme';

interface Props {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'primary' | 'ghost';
  style?: ViewStyle;
}

export const Button: React.FC<Props> = ({
  label,
  onPress,
  disabled,
  loading,
  variant = 'primary',
  style,
}) => (
  <Pressable
    onPress={onPress}
    disabled={disabled || loading}
    style={({ pressed }) => [
      styles.base,
      variant === 'primary' ? styles.primary : styles.ghost,
      (disabled || loading) && styles.disabled,
      pressed && styles.pressed,
      style,
    ]}
  >
    {loading ? (
      <ActivityIndicator color={colors.text} />
    ) : (
      <Text
        style={[styles.label, variant === 'ghost' && { color: colors.primary }]}
      >
        {label}
      </Text>
    )}
  </Pressable>
);

const styles = StyleSheet.create({
  base: {
    height: 52,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  primary: { backgroundColor: colors.primary },
  ghost: { backgroundColor: 'transparent' },
  disabled: { opacity: 0.5 },
  pressed: { opacity: 0.85 },
  label: { color: colors.text, fontSize: 16, fontWeight: '700' },
});
