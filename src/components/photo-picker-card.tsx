import { Image } from 'expo-image';
import { ActivityIndicator, StyleSheet } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { CodeChip } from '@/components/code-chip';
import { InfoTooltip } from '@/components/info-tooltip';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';

type Props = {
  imageUri: string | null;
  seed: string | null;
  loading: boolean;
  error: string | null;
  onPick: () => void;
  onClear: () => void;
};

export function PhotoPickerCard({ imageUri, seed, loading, error, onPick, onClear }: Props) {
  return (
    <Card title="Foto de la lámpara">
      <ThemedText themeColor="textSecondary">Elige una foto para generar una semilla de todo lo demás.</ThemedText>

      <InfoTooltip
        label="¿Y si elijo otra foto?"
        text="Sí funciona — cualquier foto genera un hash SHA-256 válido. Pero deja de representar la entropía física de la lámpara, así que pierdes el punto de la demo."
      />

      <Button label={imageUri ? 'Elegir otra foto' : 'Elegir foto'} onPress={onPick} />

      {loading && <ActivityIndicator />}
      {error && <ThemedText themeColor="textSecondary">{error}</ThemedText>}

      {imageUri && <Image source={{ uri: imageUri }} style={styles.preview} contentFit="cover" />}

      {seed && (
        <>
          <CodeChip numberOfLines={1}>{`seed: ${seed}`}</CodeChip>
          <Button label="Limpiar semilla" variant="secondary" onPress={onClear} />
        </>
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
