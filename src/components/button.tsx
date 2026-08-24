import { MotiView } from 'moti';
import { useState } from 'react';
import { Pressable, StyleSheet, type PressableProps } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors, Spacing } from '@/constants/theme';

type ButtonProps = Omit<PressableProps, 'style'> & {
  label: string;
  variant?: 'primary' | 'secondary';
};

export function Button({ label, variant = 'primary', disabled, onPressIn, onPressOut, ...rest }: ButtonProps) {
  const [pressed, setPressed] = useState(false);
  const isPrimary = variant === 'primary';

  return (
    <Pressable
      disabled={disabled}
      onPressIn={(e) => {
        setPressed(true);
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        setPressed(false);
        onPressOut?.(e);
      }}
      {...rest}>
      <MotiView
        animate={{ scale: pressed ? 0.96 : 1 }}
        transition={{ type: 'timing', duration: 100 }}
        style={[styles.button, isPrimary ? styles.primary : styles.secondary, disabled && styles.disabled]}>
        <ThemedText
          type="smallBold"
          style={disabled ? styles.disabledLabel : isPrimary ? styles.primaryLabel : undefined}>
          {label}
        </ThemedText>
      </MotiView>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    borderRadius: 11,
  },
  primary: {
    backgroundColor: Colors.accent,
  },
  primaryLabel: {
    color: '#FFFFFF',
  },
  secondary: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  disabled: {
    backgroundColor: '#E5E7EB',
    opacity: 0.7,
  },
  disabledLabel: {
    color: Colors.textSecondary,
  },
});
