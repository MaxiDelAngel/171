import { AvalancheCard } from '@/components/avalanche-card';
import { PhotoPickerCard } from '@/components/photo-picker-card';
import { ScreenBackground } from '@/components/screen-background';
import { SEED_STORAGE_KEY, useImageSeed } from '@/hooks/use-image-seed';

export function SeedScreen() {
  const photo = useImageSeed(SEED_STORAGE_KEY);

  return (
    <ScreenBackground title="Semilla">
      <PhotoPickerCard
        imageUri={photo.imageUri}
        seed={photo.seed}
        loading={photo.loading}
        error={photo.error}
        onPick={photo.pickImage}
      />
      <AvalancheCard />
    </ScreenBackground>
  );
}
