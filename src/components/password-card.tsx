import { useEffect, useState } from 'react';
import Toast from 'react-native-toast-message';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { CodeChip } from '@/components/code-chip';
import { ThemedText } from '@/components/themed-text';
import { generatePassword } from '@/services/crypto';

type Props = {
  seed: string | null;
};

export function PasswordCard({ seed }: Props) {
  const [password, setPassword] = useState('');
  const [rolls, setRolls] = useState(0);

  useEffect(() => {
    setPassword('');
    setRolls(0);
  }, [seed]);

  const handleGenerate = async () => {
    if (!seed) {
      Toast.show({ type: 'error', text1: 'Falta la semilla', text2: 'Elige una foto en Semilla antes de generar.' });
      return;
    }
    const next = rolls + 1;
    setPassword(await generatePassword(seed, 16, next));
    setRolls(next);
  };

  return (
    <Card title="Genera una contraseña">
      {!seed && <ThemedText themeColor="textSecondary">Elige una foto en Semilla antes de generar.</ThemedText>}

      <Button label={password ? 'Generar otra' : 'Generar contraseña'} onPress={handleGenerate} />

      {password !== '' && <CodeChip>{password}</CodeChip>}
    </Card>
  );
}
