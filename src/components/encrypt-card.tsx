import { useEffect, useState } from 'react';
import { StyleSheet, TextInput } from 'react-native';
import Toast from 'react-native-toast-message';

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

const NO_SEED_MESSAGE = 'Elige una foto en Semilla antes de cifrar.';

export function EncryptCard({ seed }: Props) {
  const [message, setMessage] = useState('');
  const [ciphertext, setCiphertext] = useState('');
  const [decrypted, setDecrypted] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setMessage('');
    setCiphertext('');
    setDecrypted('');
  }, [seed]);

  const handleEncrypt = () => {
    if (!seed) {
      Toast.show({ type: 'error', text1: 'Falta la semilla', text2: NO_SEED_MESSAGE });
      return;
    }
    setCiphertext(encryptMessage(message, seed));
    setDecrypted('');
  };

  const handleDecrypt = () => {
    if (!seed) {
      Toast.show({ type: 'error', text1: 'Falta la semilla', text2: NO_SEED_MESSAGE });
      return;
    }
    setDecrypted(decryptMessage(ciphertext, seed));
  };

  const handleLog = async () => {
    if (!seed) {
      Toast.show({ type: 'error', text1: 'Falta la semilla', text2: NO_SEED_MESSAGE });
      return;
    }
    setSaving(true);
    try {
      await logEncryptedMessage(seed, ciphertext);
      Toast.show({ type: 'success', text1: 'Guardado en Supabase' });
    } catch {
      Toast.show({ type: 'error', text1: 'Error al guardar', text2: 'Revisa las credenciales de Supabase.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card title="Cifra un mensaje">
      {!seed && <ThemedText themeColor="textSecondary">{NO_SEED_MESSAGE}</ThemedText>}

      <TextInput
        value={message}
        onChangeText={setMessage}
        placeholder="Escribe un mensaje..."
        placeholderTextColor={Colors.textSecondary}
        style={[styles.input, { color: Colors.text, borderColor: Colors.border }]}
        multiline
      />

      <Button label="Cifrar" onPress={handleEncrypt} disabled={message.trim().length === 0} />

      {ciphertext !== '' && (
        <>
          <CodeChip>{ciphertext}</CodeChip>
          <Button label="Descifrar" variant="secondary" onPress={handleDecrypt} />
          <Button
            label={saving ? 'Guardando...' : 'Guardar en Supabase'}
            variant="secondary"
            onPress={handleLog}
            disabled={saving}
          />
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
