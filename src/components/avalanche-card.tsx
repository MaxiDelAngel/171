import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useImageSeed } from '@/hooks/use-image-seed';
import { avalancheDiff } from '@/services/crypto';

export function AvalancheCard() {
  const photoA = useImageSeed();
  const photoB = useImageSeed();

  const diff = photoA.seed && photoB.seed ? avalancheDiff(photoA.seed, photoB.seed) : null;

  return (
    <Card title="4. Efecto avalancha">
      <ThemedText themeColor="textSecondary">
        Elige dos fotos casi idénticas de la lámpara y compara qué tan distintos son sus hashes.
      </ThemedText>

      <ThemedView style={styles.row}>
        <ThemedView style={styles.column}>
          <Button
            label={photoA.imageUri ? 'Foto A ✓' : 'Elegir foto A'}
            variant="secondary"
            onPress={photoA.pickImage}
          />
          {photoA.imageUri && (
            <Image source={{ uri: photoA.imageUri }} style={styles.thumb} contentFit="cover" />
          )}
        </ThemedView>
        <ThemedView style={styles.column}>
          <Button
            label={photoB.imageUri ? 'Foto B ✓' : 'Elegir foto B'}
            variant="secondary"
            onPress={photoB.pickImage}
          />
          {photoB.imageUri && (
            <Image source={{ uri: photoB.imageUri }} style={styles.thumb} contentFit="cover" />
          )}
        </ThemedView>
      </ThemedView>

      {photoA.seed && (
        <ThemedText type="code" numberOfLines={1} themeColor="textSecondary">
          A: {photoA.seed}
        </ThemedText>
      )}
      {photoB.seed && (
        <ThemedText type="code" numberOfLines={1} themeColor="textSecondary">
          B: {photoB.seed}
        </ThemedText>
      )}

      {diff && (
        <ThemedText type="smallBold">
          {diff.diffBits} de {diff.totalBits} bits distintos ({diff.diffPercent.toFixed(1)}%)
        </ThemedText>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: Spacing.three,
  },
  column: {
    flex: 1,
    gap: Spacing.two,
  },
  thumb: {
    width: '100%',
    height: 100,
    borderRadius: Spacing.two,
  },
});
