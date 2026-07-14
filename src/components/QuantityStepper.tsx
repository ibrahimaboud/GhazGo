import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme';

type Props = {
  value: number;
  min: number;
  max: number;
  onChange: (next: number) => void;
};

export function QuantityStepper({ value, min, max, onChange }: Props) {
  const canDecrement = value > min;
  const canIncrement = value < max;

  return (
    <View style={styles.row}>
      <Pressable
        disabled={!canDecrement}
        onPress={() => onChange(Math.max(min, value - 1))}
        style={[styles.button, styles.minusButton, !canDecrement && styles.disabled]}
        hitSlop={8}
      >
        <Text style={styles.minusGlyph}>−</Text>
      </Pressable>
      <Text style={styles.value}>{value}</Text>
      <Pressable
        disabled={!canIncrement}
        onPress={() => onChange(Math.min(max, value + 1))}
        style={[styles.button, styles.plusButton, !canIncrement && styles.disabled]}
        hitSlop={8}
      >
        <Text style={styles.plusGlyph}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  button: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  minusButton: { backgroundColor: '#F1EADF' },
  plusButton: { backgroundColor: colors.ink },
  disabled: { opacity: 0.4 },
  minusGlyph: { fontSize: 20, color: colors.muted, lineHeight: 22 },
  plusGlyph: { fontSize: 20, color: '#FFF', lineHeight: 22 },
  value: {
    fontFamily: fonts.bold,
    fontSize: 18,
    color: colors.ink,
    minWidth: 18,
    textAlign: 'center',
  },
});
