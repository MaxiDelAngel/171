import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import 'react-native-url-polyfill/auto';

// vienen de .env.local (ver .env.example) — si falta, usamos un placeholder
// válido para que createClient no truene la app antes de configurarlo
const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL ?? 'https://placeholder.supabase.co';
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? 'placeholder-anon-key';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: false,
    persistSession: false,
    detectSessionInUrl: false,
  },
});

// solo guardamos el hash y el cifrado, nunca el mensaje en claro ni el seed
export async function logEncryptedMessage(imageHash: string, ciphertext: string) {
  const { error } = await supabase
    .from('encrypted_messages')
    .insert({ image_hash: imageHash, ciphertext });

  if (error) throw error;
}

export async function logVaultItem(imageHash: string, label: string, encryptedValue: string) {
  const { error } = await supabase
    .from('vault_items')
    .insert({ image_hash: imageHash, label, encrypted_value: encryptedValue });

  if (error) throw error;
}
