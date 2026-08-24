import { MotiView } from 'moti';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors, Spacing } from '@/constants/theme';

const COLUMNS = 16;

type Props = {
  bits: boolean[];
};

export function AvalancheGrid({ bits }: Props) {
  const rows: boolean[][] = [];
  for (let i = 0; i < bits.length; i += COLUMNS) {
    rows.push(bits.slice(i, i + COLUMNS));
  }

  return (
    <MotiView
      from={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'timing', duration: 250 }}>
      <View style={styles.grid}>
        {rows.map((row, r) => (
          <View key={r} style={styles.row}>
            {row.map((differs, c) => (
              <View key={c} style={[styles.cell, differs ? styles.cellDiff : styles.cellSame]} />
            ))}
          </View>
        ))}
      </View>

      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.swatch, styles.cellDiff]} />
          <ThemedText type="small" themeColor="textSecondary">
            distinto
          </ThemedText>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.swatch, styles.cellSame]} />
          <ThemedText type="small" themeColor="textSecondary">
            igual
          </ThemedText>
        </View>
      </View>
    </MotiView>
  );
}

const styles = StyleSheet.create({
  grid: {
    gap: 2,
  },
  row: {
    flexDirection: 'row',
    gap: 2,
  },
  cell: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 3,
  },
  cellSame: {
    backgroundColor: Colors.border,
  },
  cellDiff: {
    backgroundColor: Colors.accent,
  },
  legend: {
    flexDirection: 'row',
    gap: Spacing.four,
    marginTop: Spacing.two,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  swatch: {
    width: 10,
    height: 10,
    borderRadius: 2,
  },
});
