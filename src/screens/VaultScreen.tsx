import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { AnimatePresence, MotiView } from 'moti';
import { useCallback, useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet } from 'react-native';
import Toast from 'react-native-toast-message';

import { Button } from '@/components/button';
import { ScreenBackground } from '@/components/screen-background';
import { ThemedText } from '@/components/themed-text';
import { VaultAddForm } from '@/components/vault-add-form';
import { VaultItemCard } from '@/components/vault-item-card';
import { Colors, Spacing } from '@/constants/theme';
import { useStoredSeed } from '@/hooks/use-stored-seed';
import { addVaultItem, clearVault, getVaultItems, type VaultItem } from '@/services/vault';

export function VaultScreen() {
  const seed = useStoredSeed();
  const [unlocked, setUnlocked] = useState(false);
  const [items, setItems] = useState<VaultItem[]>([]);

  useEffect(() => {
    setUnlocked(false);
  }, [seed]);

  useFocusEffect(
    useCallback(() => {
      getVaultItems().then(setItems);
    }, [])
  );

  const handleAdd = async (label: string, value: string) => {
    if (!seed) {
      Toast.show({ type: 'error', text1: 'Falta la semilla', text2: 'Elige una foto en Semilla primero.' });
      return;
    }
    try {
      const item = await addVaultItem(label, value, seed);
      setItems((prev) => [item, ...prev]);
      Toast.show({ type: 'success', text1: 'Guardado en el vault' });
    } catch {
      Toast.show({ type: 'error', text1: 'No se pudo guardar', text2: 'Intenta de nuevo.' });
    }
  };

  const handleClearVault = () => {
    Alert.alert('¿Borrar todos los items guardados en la bóveda?', 'Esto no se puede deshacer.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Confirmar',
        style: 'destructive',
        onPress: async () => {
          try {
            await clearVault();
            Toast.show({ type: 'success', text1: 'Bóveda vaciada' });
          } catch {
            Toast.show({ type: 'error', text1: 'No se pudo vaciar todo', text2: 'Se borró localmente, revisa Supabase.' });
          } finally {
            setItems(await getVaultItems());
          }
        },
      },
    ]);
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

            {items.length > 0 && (
              <Pressable onPress={handleClearVault} hitSlop={8} style={styles.clearVaultButton}>
                <Ionicons name="trash-outline" size={16} color={Colors.danger} />
                <ThemedText type="small" themeColor="danger">
                  Vaciar bóveda
                </ThemedText>
              </Pressable>
            )}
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
  clearVaultButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    gap: Spacing.one,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    borderRadius: 11,
    backgroundColor: Colors.dangerBackground,
    borderWidth: 1,
    borderColor: Colors.dangerBorder,
  },
});
