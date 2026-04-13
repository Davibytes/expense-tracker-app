import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import PaginationDots from '../components/PaginationDots';
import { colors, spacing, radius } from '../theme/colors';

export default function Onboarding3Screen({ navigation }) {
  return (
    <View style={styles.bg}>
      <View style={styles.card}>
        <Text style={styles.title}>Take Control of Your Budget</Text>
        <Text style={styles.subtitle}>Start managing your expenses today.</Text>
        <PaginationDots total={3} active={2} />
        <PrimaryButton
          title="Get Started"
          onPress={() => navigation.navigate('Login')}
          showArrow
          style={styles.btn}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.xxl,
    padding: spacing.xl,
    width: '100%',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.white,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: spacing.sm,
  },
  btn: { width: '100%', marginTop: spacing.xl },
});
