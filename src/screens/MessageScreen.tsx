import { EncryptCard } from '@/components/encrypt-card';
import { ScreenBackground } from '@/components/screen-background';
import { useStoredSeed } from '@/hooks/use-stored-seed';

export function MessageScreen() {
  const seed = useStoredSeed();

  return (
    <ScreenBackground title="Mensaje">
      <EncryptCard seed={seed} />
    </ScreenBackground>
  );
}
