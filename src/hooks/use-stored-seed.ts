import { useFocusEffect } from '@react-navigation/native';
import * as SecureStore from 'expo-secure-store';
import { useCallback, useState } from 'react';

import { SEED_STORAGE_KEY } from '@/hooks/use-image-seed';

export function useStoredSeed() {
  const [seed, setSeed] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      SecureStore.getItemAsync(SEED_STORAGE_KEY).then(setSeed);
    }, [])
  );

  return seed;
}
