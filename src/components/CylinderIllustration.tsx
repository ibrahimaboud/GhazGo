import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { fonts } from '../theme';

export function CylinderIllustration() {
  return (
    <View style={styles.wrap}>
      <View style={styles.valve} />
      <View style={styles.collar} />
      <LinearGradient
        colors={['#255059', '#3A7280', '#2A5B66']}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={styles.body}
      >
        <Text style={styles.label}>12.5 kg</Text>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', flexShrink: 0 },
  valve: {
    width: 16,
    height: 12,
    backgroundColor: '#8E8879',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  collar: {
    width: 38,
    height: 12,
    backgroundColor: '#C9C2B2',
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  body: {
    width: 78,
    height: 104,
    borderRadius: 14,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 10,
  },
  label: {
    fontFamily: fonts.bold,
    fontSize: 11,
    color: 'rgba(255,255,255,0.85)',
  },
});
