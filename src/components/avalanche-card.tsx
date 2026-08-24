import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { AvalancheGrid } from '@/components/avalanche-grid';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { CodeChip } from '@/components/code-chip';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useImageSeed } from '@/hooks/use-image-seed';
import { avalancheDiff } from '@/services/crypto';

export function AvalancheCard() {
  const photoA = useImageSeed();
  const photoB = useImageSeed();

  const diff = photoA.seed && photoB.seed ? avalancheDiff(photoA.seed, photoB.seed) : null;

  const handleClear = () => {
    photoA.clear();
    photoB.clear();
  };

  return (
    <Card title="Efecto avalancha">
      <ThemedText themeColor="textSecondary">
        Elige dos fotos casi idénticas de la lámpara y compara qué tan distintos son sus hashes.
      </ThemedText>

      <View style={styles.row}>
        <View style={styles.column}>
          <Button
            label={photoA.imageUri ? 'Foto A ✓' : 'Elegir foto A'}
            variant="secondary"
            onPress={photoA.pickImage}
          />
          {photoA.imageUri && (
            <Image source={{ uri: photoA.imageUri }} style={styles.thumb} contentFit="cover" />
          )}
        </View>
        <View style={styles.column}>
          <Button
            label={photoB.imageUri ? 'Foto B ✓' : 'Elegir foto B'}
            variant="secondary"
            onPress={photoB.pickImage}
          />
          {photoB.imageUri && (
            <Image source={{ uri: photoB.imageUri }} style={styles.thumb} contentFit="cover" />
          )}
        </View>
      </View>

      {(photoA.imageUri || photoB.imageUri) && (
        <Button label="Limpiar comparación" variant="secondary" onPress={handleClear} />
      )}

      {photoA.seed && <CodeChip numberOfLines={1}>{`A: ${photoA.seed}`}</CodeChip>}
      {photoB.seed && <CodeChip numberOfLines={1}>{`B: ${photoB.seed}`}</CodeChip>}

      {diff && (
        <>
          <AvalancheGrid bits={diff.bits} />
          <ThemedText type="smallBold">
            {diff.diffBits} de {diff.totalBits} bits distintos ({diff.diffPercent.toFixed(1)}%)
          </ThemedText>
        </>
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
