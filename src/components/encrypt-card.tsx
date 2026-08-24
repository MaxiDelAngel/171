import { useState } from 'react';
import { StyleSheet, TextInput } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { CodeChip } from '@/components/code-chip';
import { ThemedText } from '@/components/themed-text';
import { Colors, Spacing } from '@/constants/theme';
import { decryptMessage, encryptMessage } from '@/services/crypto';
import { logEncryptedMessage } from '@/services/supabase';

type Props = {
  seed: string | null;
};

type LogStatus = 'idle' | 'saving' | 'saved' | 'error';

export function EncryptCard({ seed }: Props) {
  const [message, setMessage] = useState('');
  const [ciphertext, setCiphertext] = useState('');
  const [decrypted, setDecrypted] = useState('');
  const [logStatus, setLogStatus] = useState<LogStatus>('idle');

  const handleEncrypt = () => {
    if (!seed) return;
    setCiphertext(encryptMessage(message, seed));
    setDecrypted('');
    setLogStatus('idle');
  };

  const handleDecrypt = () => {
    if (!seed || !ciphertext) return;
    setDecrypted(decryptMessage(ciphertext, seed));
  };

  const handleLog = async () => {
    if (!seed || !ciphertext) return;
    setLogStatus('saving');
    try {
      await logEncryptedMessage(seed, ciphertext);
      setLogStatus('saved');
    } catch {
      setLogStatus('error');
    }
  };

  return (
    <Card title="2. Cifra un mensaje">
      {!seed && <ThemedText themeColor="textSecondary">Elige primero una foto arriba.</ThemedText>}

      <TextInput
        editable={Boolean(seed)}
        value={message}
        onChangeText={setMessage}
        placeholder="Escribe un mensaje..."
        placeholderTextColor={Colors.textSecondary}
        style={[styles.input, { color: Colors.text, borderColor: Colors.border }]}
        multiline
      />

      <Button label="Cifrar" onPress={handleEncrypt} disabled={!seed || message.trim().length === 0} />

      {ciphertext !== '' && (
        <>
          <CodeChip>{ciphertext}</CodeChip>
          <Button label="Descifrar" variant="secondary" onPress={handleDecrypt} />
          <Button
            label={logStatus === 'saving' ? 'Guardando...' : 'Guardar en Supabase'}
            variant="secondary"
            onPress={handleLog}
            disabled={logStatus === 'saving'}
          />
          {logStatus === 'saved' && <ThemedText type="small">Guardado ✓</ThemedText>}
          {logStatus === 'error' && (
            <ThemedText type="small">Error al guardar. Revisa las credenciales de Supabase.</ThemedText>
          )}
        </>
      )}

      {decrypted !== '' && <ThemedText>{decrypted}</ThemedText>}
    </Card>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderRadius: Spacing.two,
    padding: Spacing.three,
    minHeight: 44,
  },
});
