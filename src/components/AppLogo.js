import React from 'react';
import { View, Image, StyleSheet } from 'react-native';

export default function AppLogo({ size = 64 }) {
  return (
    <View style={[styles.container, { width: size, height: size, borderRadius: size * 0.22 }]}>
      <Image
        source={require('../../assets/app_logo.png')}
        style={{ width: size, height: size, borderRadius: size * 0.22 }}
        resizeMode="cover"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { overflow: 'hidden' },
});
