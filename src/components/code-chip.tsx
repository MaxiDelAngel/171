import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

type Props = {
  children: string;
  numberOfLines?: number;
};

export function CodeChip({ children, numberOfLines }: Props) {
  return (
    <ThemedView type="codeBackground" style={styles.chip}>
      <ThemedText type="code" themeColor="codeText" numberOfLines={numberOfLines}>
        {children}
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderRadius: Spacing.two,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
});
