import { useState } from 'react';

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

  const handleGenerate = async () => {
    if (!seed) return;
    const next = rolls + 1;
    setPassword(await generatePassword(seed, 16, next));
    setRolls(next);
  };

  return (
    <Card title="3. Genera una contraseña">
      {!seed && <ThemedText themeColor="textSecondary">Elige primero una foto arriba.</ThemedText>}

      <Button
        label={password ? 'Generar otra' : 'Generar contraseña'}
        onPress={handleGenerate}
        disabled={!seed}
      />

      {password !== '' && <CodeChip>{password}</CodeChip>}
    </Card>
  );
}
