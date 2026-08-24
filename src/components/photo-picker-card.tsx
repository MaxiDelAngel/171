import { Image } from 'expo-image';
import { ActivityIndicator, StyleSheet } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { CodeChip } from '@/components/code-chip';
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

      {seed && <CodeChip numberOfLines={1}>{`seed: ${seed}`}</CodeChip>}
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
