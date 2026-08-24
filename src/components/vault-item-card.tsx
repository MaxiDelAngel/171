import { Ionicons } from '@expo/vector-icons';
import { MotiView } from 'moti';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { CodeChip } from '@/components/code-chip';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Spacing } from '@/constants/theme';
import { decryptMessage } from '@/services/crypto';
import type { VaultItem } from '@/services/vault';

type Props = {
  item: VaultItem;
  seed: string;
};

export function VaultItemCard({ item, seed }: Props) {
  const [revealed, setRevealed] = useState(false);

  return (
    <MotiView
      from={{ opacity: 0, translateY: 8 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 200 }}>
      <ThemedView type="surface" style={styles.card}>
        <View style={styles.row}>
          <ThemedText type="smallBold">{item.label}</ThemedText>
          <Pressable onPress={() => setRevealed((v) => !v)} hitSlop={8}>
            <Ionicons name={revealed ? 'eye-off-outline' : 'eye-outline'} size={20} color={Colors.textSecondary} />
          </Pressable>
        </View>

        {revealed && <CodeChip>{decryptMessage(item.encryptedValue, seed)}</CodeChip>}
      </ThemedView>
    </MotiView>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Spacing.three,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
