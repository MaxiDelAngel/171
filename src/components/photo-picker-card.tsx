import { Image } from 'expo-image';
import { ActivityIndicator, StyleSheet } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';

type Props = {
  imageUri: string | null;
  seed: string | null;
  loading: boolean;
  error: string | null;
  onPick: () => void;
};

export function PhotoPickerCard({ imageUri, seed, loading, error, onPick }: Props) {
  return (
    <Card title="1. Foto de la lámpara">
      <Button label={imageUri ? 'Elegir otra foto' : 'Elegir foto'} onPress={onPick} />

      {loading && <ActivityIndicator />}
      {error && <ThemedText themeColor="textSecondary">{error}</ThemedText>}

      {imageUri && <Image source={{ uri: imageUri }} style={styles.preview} contentFit="cover" />}

      {seed && (
        <ThemedText type="code" numberOfLines={1} themeColor="textSecondary">
          seed: {seed}
        </ThemedText>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  preview: {
    width: '100%',
    height: 180,
    borderRadius: Spacing.two,
  },
});
