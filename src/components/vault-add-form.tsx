import { useState } from 'react';
import { StyleSheet, TextInput } from 'react-native';

import { Button } from '@/components/button';
import { ThemedView } from '@/components/themed-view';
import { Colors, Spacing } from '@/constants/theme';

type Props = {
  onSubmit: (label: string, value: string) => Promise<void>;
};

export function VaultAddForm({ onSubmit }: Props) {
  const [open, setOpen] = useState(false);
  const [label, setLabel] = useState('');
  const [value, setValue] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await onSubmit(label, value);
    setLabel('');
    setValue('');
    setSaving(false);
    setOpen(false);
  };

  if (!open) {
    return <Button label="+ Agregar" variant="secondary" onPress={() => setOpen(true)} />;
  }

  return (
    <ThemedView type="surface" style={styles.form}>
      <TextInput
        value={label}
        onChangeText={setLabel}
        placeholder="Etiqueta (ej. Wi-Fi de casa)"
        placeholderTextColor={Colors.textSecondary}
        style={[styles.input, { color: Colors.text, borderColor: Colors.border }]}
      />
      <TextInput
        value={value}
        onChangeText={setValue}
        placeholder="Valor a guardar"
        placeholderTextColor={Colors.textSecondary}
        style={[styles.input, { color: Colors.text, borderColor: Colors.border }]}
      />
      <Button
        label={saving ? 'Guardando...' : 'Guardar'}
        onPress={handleSave}
        disabled={saving || !label.trim() || !value.trim()}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  form: {
    borderRadius: Spacing.three,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  input: {
    borderWidth: 1,
    borderRadius: Spacing.two,
    padding: Spacing.three,
    minHeight: 44,
  },
});
