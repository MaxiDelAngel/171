import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';

import { encryptMessage } from '@/services/crypto';
import { clearVaultItems, logVaultItem } from '@/services/supabase';

const VAULT_STORAGE_KEY = 'lava_vault_items';

export type VaultItem = {
  id: string;
  label: string;
  encryptedValue: string;
  createdAt: string;
};

export async function getVaultItems(): Promise<VaultItem[]> {
  const raw = await AsyncStorage.getItem(VAULT_STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

export async function addVaultItem(label: string, value: string, seed: string): Promise<VaultItem> {
  const item: VaultItem = {
    id: Crypto.randomUUID(),
    label,
    encryptedValue: encryptMessage(value, seed),
    createdAt: new Date().toISOString(),
  };

  const items = await getVaultItems();
  await AsyncStorage.setItem(VAULT_STORAGE_KEY, JSON.stringify([item, ...items]));

  try {
    await logVaultItem(seed, item.label, item.encryptedValue);
  } catch {
    // el respaldo en Supabase es best-effort, el vault local ya quedó guardado
  }

  return item;
}

export async function clearVault(): Promise<void> {
  await AsyncStorage.removeItem(VAULT_STORAGE_KEY);
  await clearVaultItems();
}
