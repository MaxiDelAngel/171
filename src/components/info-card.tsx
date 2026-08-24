import { Ionicons } from '@expo/vector-icons';
import { MotiView } from 'moti';
import type { ReactNode } from 'react';
import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Spacing } from '@/constants/theme';

type InfoCardProps = {
  title: string;
  children: ReactNode;
};

export function InfoCard({ title, children }: InfoCardProps) {
  return (
    <MotiView
      from={{ opacity: 0, translateY: 12 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 250 }}>
      <ThemedView type="infoBackground" style={styles.card}>
        <ThemedView type="infoBackground" style={styles.header}>
          <Ionicons name="information-circle" size={18} color={Colors.accent} />
          <ThemedText type="smallBold" themeColor="accent">
            {title}
          </ThemedText>
        </ThemedView>
        {children}
      </ThemedView>
    </MotiView>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Spacing.three,
    padding: Spacing.four,
    gap: Spacing.two,
    borderWidth: 1,
    borderColor: Colors.infoBorder,
    borderLeftWidth: 3,
    borderLeftColor: Colors.accent,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
});
