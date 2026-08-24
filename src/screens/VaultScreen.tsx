import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { AnimatePresence, MotiView } from 'moti';
import { useCallback, useState } from 'react';
import { StyleSheet } from 'react-native';

import { Button } from '@/components/button';
import { ScreenBackground } from '@/components/screen-background';
import { ThemedText } from '@/components/themed-text';
import { VaultAddForm } from '@/components/vault-add-form';
import { VaultItemCard } from '@/components/vault-item-card';
import { Colors, Spacing } from '@/constants/theme';
import { useStoredSeed } from '@/hooks/use-stored-seed';
import { addVaultItem, getVaultItems, type VaultItem } from '@/services/vault';

export function VaultScreen() {
  const seed = useStoredSeed();
  const [unlocked, setUnlocked] = useState(false);
  const [items, setItems] = useState<VaultItem[]>([]);

  useFocusEffect(
    useCallback(() => {
      getVaultItems().then(setItems);
    }, [])
  );

  const handleAdd = async (label: string, value: string) => {
    if (!seed) return;
    const item = await addVaultItem(label, value, seed);
    setItems((prev) => [item, ...prev]);
  };

  return (
    <ScreenBackground title="Vault">
      <AnimatePresence>
        {!unlocked && (
          <MotiView
            key="locked"
            from={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'timing', duration: 250 }}
            style={styles.lockedPanel}>
            <Ionicons name="lock-closed" size={64} color={Colors.textSecondary} />
            <ThemedText themeColor="textSecondary" style={styles.lockedText}>
              Desbloquea con tu semilla de lámpara de lava
            </ThemedText>

            {!seed && (
              <ThemedText themeColor="textSecondary" style={styles.lockedText}>
                Ve a Semilla y elige una foto primero.
              </ThemedText>
            )}

            {seed && <Button label="Desbloquear" onPress={() => setUnlocked(true)} />}
          </MotiView>
        )}

        {unlocked && seed && (
          <MotiView
            key="unlocked"
            from={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'timing', duration: 250 }}
            style={styles.unlockedPanel}>
            {items.map((item) => (
              <VaultItemCard key={item.id} item={item} seed={seed} />
            ))}
            <VaultAddForm onSubmit={handleAdd} />
          </MotiView>
        )}
      </AnimatePresence>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  lockedPanel: {
    alignItems: 'center',
    gap: Spacing.three,
    paddingVertical: Spacing.six,
  },
  lockedText: {
    textAlign: 'center',
  },
  unlockedPanel: {
    gap: Spacing.three,
  },
});
