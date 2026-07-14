import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CylinderIllustration } from '../../components/CylinderIllustration';
import { PulsingDot } from '../../components/PulsingDot';
import { QuantityStepper } from '../../components/QuantityStepper';
import { ToggleSwitch } from '../../components/ToggleSwitch';
import { ChevronDownIcon } from '../../components/icons/TabIcons';
import { CYLINDER_PRICE_JD, MAX_QTY, MIN_QTY, URGENT_FEE_JD } from '../../constants/pricing';
import { colors, fonts, radius, shadow, type } from '../../theme';
import { formatJD } from '../../utils/currency';

export default function HomeScreen() {
  const [qty, setQty] = useState(1);
  const [urgent, setUrgent] = useState(false);

  const total = useMemo(() => {
    return CYLINDER_PRICE_JD * qty + (urgent ? URGENT_FEE_JD : 0);
  }, [qty, urgent]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.greeting}>Good morning, Rana</Text>
        <View style={styles.addressRow}>
          <View style={styles.addressDot} />
          <Text style={styles.addressText}>Home — Abdoun, Amman</Text>
          <ChevronDownIcon color={colors.muted} />
        </View>

        <View style={[styles.card, shadow.card]}>
          <CylinderIllustration />
          <View style={styles.productInfo}>
            <Text style={styles.productName}>Standard cylinder</Text>
            <Text style={styles.productSubtitle}>Swap & refill · sealed & inspected</Text>
            <Text style={styles.price}>{formatJD(CYLINDER_PRICE_JD)}</Text>
            <View style={styles.availabilityRow}>
              <PulsingDot color={colors.successGreen} />
              <Text style={styles.availabilityText}>3 dealers online nearby · 25–35 min</Text>
            </View>
          </View>
        </View>

        <View style={[styles.optionsCard, shadow.card]}>
          <View style={styles.optionRow}>
            <Text style={styles.optionLabel}>Quantity</Text>
            <QuantityStepper value={qty} min={MIN_QTY} max={MAX_QTY} onChange={setQty} />
          </View>
          <View style={styles.divider} />
          <View style={styles.optionRow}>
            <View>
              <Text style={styles.optionLabel}>Urgent delivery</Text>
              <Text style={styles.optionCaption}>Jump the queue · +{formatJD(URGENT_FEE_JD)}</Text>
            </View>
            <ToggleSwitch value={urgent} onChange={setUrgent} />
          </View>
        </View>

        <Pressable style={[styles.cta, shadow.primaryCta]}>
          <Text style={styles.ctaLabel}>Order now</Text>
          <Text style={styles.ctaTotal}>{formatJD(total)}</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.warmPaper },
  scroll: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 32 },
  greeting: { fontSize: 14, color: colors.muted },
  addressRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 6 },
  addressDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.flameAmber },
  addressText: { fontSize: 18, fontWeight: '700', color: colors.ink },
  card: {
    marginTop: 20,
    backgroundColor: colors.cardWhite,
    borderRadius: radius.card,
    padding: 22,
    flexDirection: 'row',
    gap: 20,
  },
  productInfo: { flex: 1, gap: 6 },
  productName: { fontSize: type.row + 1, fontWeight: '700', color: colors.ink },
  productSubtitle: { fontSize: type.caption + 1, color: colors.muted },
  price: {
    fontFamily: fonts.brand,
    fontWeight: '800',
    fontSize: 28,
    color: colors.ink,
    marginTop: 4,
  },
  availabilityRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  availabilityText: { fontSize: type.caption, color: colors.successGreen },
  optionsCard: {
    marginTop: 14,
    backgroundColor: colors.cardWhite,
    borderRadius: 20,
    paddingHorizontal: 18,
  },
  optionRow: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionLabel: { fontSize: type.row, color: colors.ink },
  optionCaption: { fontSize: type.caption, color: colors.muted, marginTop: 2 },
  divider: { height: 1, backgroundColor: colors.divider },
  cta: {
    marginTop: 18,
    backgroundColor: colors.flameAmber,
    borderRadius: radius.pill,
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
  },
  ctaLabel: { fontSize: type.body, fontWeight: '700', color: '#FFF' },
  ctaTotal: { fontFamily: fonts.bold, fontSize: type.body, fontWeight: '700', color: '#FFF' },
});
