import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

export default function PaginationDots({ total, active }) {
  return (
    <View style={styles.container}>
      {Array.from({ length: total }).map((_, i) => (
        <View
          key={i}
          style={[styles.dot, i === active ? styles.activeDot : styles.inactiveDot]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection:'row', alignItems:'center', justifyContent:'center', gap:6, marginTop:14 },
  dot: { height: 7, borderRadius: 999 },
  activeDot: { width: 24, backgroundColor: colors.primary },
  inactiveDot: { width: 7, backgroundColor: '#2A3550' },
});
