import { PasswordCard } from '@/components/password-card';
import { ScreenBackground } from '@/components/screen-background';
import { useStoredSeed } from '@/hooks/use-stored-seed';

export function PasswordScreen() {
  const seed = useStoredSeed();

  return (
    <ScreenBackground title="Contraseña">
      <PasswordCard seed={seed} />
    </ScreenBackground>
  );
}
