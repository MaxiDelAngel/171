import { Ionicons } from '@expo/vector-icons';
import { MotiView } from 'moti';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Spacing } from '@/constants/theme';

type Props = {
  label: string;
  text: string;
};

export function InfoTooltip({ label, text }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <View style={styles.wrapper}>
      <Pressable onPress={() => setOpen((v) => !v)} style={styles.trigger} hitSlop={8}>
        <Ionicons name="help-circle-outline" size={16} color={Colors.accent} />
        <ThemedText type="small" themeColor="accent">
          {label}
        </ThemedText>
      </Pressable>

      {open && (
        <MotiView
          from={{ opacity: 0, translateY: -4 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 150 }}>
          <ThemedView type="infoBackground" style={styles.bubble}>
            <ThemedText type="small" themeColor="textSecondary">
              {text}
            </ThemedText>
          </ThemedView>
        </MotiView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: Spacing.two,
    alignSelf: 'flex-start',
  },
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  bubble: {
    borderRadius: Spacing.two,
    borderWidth: 1,
    borderColor: Colors.infoBorder,
    padding: Spacing.three,
  },
});
