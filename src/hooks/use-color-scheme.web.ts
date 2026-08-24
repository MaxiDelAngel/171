import { useEffect, useState } from 'react';
import { useColorScheme as useRNColorScheme } from 'react-native';

// en web hay que recalcular esto ya montado, si no el tema sale mal la primera vez
export function useColorScheme() {
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  const colorScheme = useRNColorScheme();

  if (hasHydrated) {
    return colorScheme;
  }

  return 'light';
}
