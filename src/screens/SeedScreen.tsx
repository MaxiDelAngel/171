import { Alert } from 'react-native';
import Toast from 'react-native-toast-message';

import { AvalancheCard } from '@/components/avalanche-card';
import { InfoCard } from '@/components/info-card';
import { PhotoPickerCard } from '@/components/photo-picker-card';
import { ScreenBackground } from '@/components/screen-background';
import { ThemedText } from '@/components/themed-text';
import { SEED_STORAGE_KEY, useImageSeed } from '@/hooks/use-image-seed';

export function SeedScreen() {
  const photo = useImageSeed(SEED_STORAGE_KEY);

  const handleClear = () => {
    Alert.alert(
      '¿Borrar la semilla actual?',
      'Vas a perder acceso a todo lo cifrado con ella hasta que elijas la misma foto de nuevo.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Confirmar',
          style: 'destructive',
          onPress: async () => {
            await photo.clear();
            Toast.show({ type: 'success', text1: 'Semilla borrada', text2: 'Elige otra foto para generar una nueva.' });
          },
        },
      ]
    );
  };

  return (
    <ScreenBackground title="Semilla">
      <PhotoPickerCard
        imageUri={photo.imageUri}
        seed={photo.seed}
        loading={photo.loading}
        error={photo.error}
        onPick={photo.pickImage}
        onClear={handleClear}
      />

      <InfoCard title="¿Qué es esto?">
        <ThemedText themeColor="textSecondary">
          Tu foto de la lámpara es la fuente de entropía: cada blob es irrepetible, así que de ahí sale una
          semilla SHA-256 única que cifra mensajes, genera contraseñas y protege tu bóveda.
        </ThemedText>
      </InfoCard>

      <AvalancheCard />
    </ScreenBackground>
  );
}
