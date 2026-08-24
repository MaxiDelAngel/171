import * as ImagePicker from 'expo-image-picker';
import * as SecureStore from 'expo-secure-store';
import { useCallback, useEffect, useState } from 'react';

import { seedFromImage } from '@/services/crypto';

export const SEED_STORAGE_KEY = 'lava_seed';

export function useImageSeed(secureStoreKey?: string) {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [seed, setSeed] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!secureStoreKey) return;
    SecureStore.getItemAsync(secureStoreKey).then((stored) => {
      if (stored) setSeed(stored);
    });
  }, [secureStoreKey]);

  const pickImage = useCallback(async () => {
    setError(null);

    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      setError('Se necesita acceso a la galería para elegir una foto.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      base64: true,
      quality: 0.5,
    });
    if (result.canceled || !result.assets[0]?.base64) return;

    setLoading(true);
    try {
      const hash = await seedFromImage(result.assets[0].base64);
      setImageUri(result.assets[0].uri);
      setSeed(hash);
      if (secureStoreKey) {
        await SecureStore.setItemAsync(secureStoreKey, hash);
      }
    } catch {
      setError('No se pudo procesar la imagen.');
    } finally {
      setLoading(false);
    }
  }, [secureStoreKey]);

  const clear = useCallback(async () => {
    setImageUri(null);
    setSeed(null);
    setError(null);
    if (secureStoreKey) {
      await SecureStore.deleteItemAsync(secureStoreKey);
    }
  }, [secureStoreKey]);

  return { imageUri, seed, loading, error, pickImage, clear };
}
