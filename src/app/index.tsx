import { LinearGradient } from 'expo-linear-gradient';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AvalancheCard } from '@/components/avalanche-card';
import { EncryptCard } from '@/components/encrypt-card';
import { PasswordCard } from '@/components/password-card';
import { PhotoPickerCard } from '@/components/photo-picker-card';
import { ThemedText } from '@/components/themed-text';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useImageSeed } from '@/hooks/use-image-seed';

export default function LavaCryptoScreen() {
  const photo = useImageSeed('lava_seed');

  return (
    <LinearGradient colors={['#2b0a3d', '#7b1fa2', '#ff6f3c']} style={styles.gradient}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <ThemedText type="title" style={styles.title}>
            Cifrado con Lámpara de Lava
          </ThemedText>

          <PhotoPickerCard
            imageUri={photo.imageUri}
            seed={photo.seed}
            loading={photo.loading}
            error={photo.error}
            onPick={photo.pickImage}
          />
          <EncryptCard seed={photo.seed} />
          <PasswordCard seed={photo.seed} />
          <AvalancheCard />
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    padding: Spacing.four,
    gap: Spacing.four,
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    width: '100%',
  },
  title: {
    fontSize: 28,
    lineHeight: 34,
    textAlign: 'center',
    color: '#ffffff',
  },
});
