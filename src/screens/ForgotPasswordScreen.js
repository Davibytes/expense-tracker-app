import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';
import { colors, spacing, radius } from '../theme/colors';
import { forgotPassword } from '../api/auth';

export default function ForgotPasswordScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleReset = async () => {
    if (!email) { Alert.alert('Error', 'Please enter your email'); return; }
    setLoading(true);
    try {
      await forgotPassword(email);
      Alert.alert('Email Sent', 'Check your inbox for a reset link.', [
        { text: 'OK', onPress: () => navigation.navigate('Login') },
      ]);
    } catch (err) {
      Alert.alert('Error', err.message || 'Something went wrong');
    } finally { setLoading(false); }
  };

  return (
    <KeyboardAvoidingView style={styles.bg} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <TouchableOpacity style={styles.backRow} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back-outline" size={16} color={colors.textMuted} />
            <Text style={styles.backText}>Back to Login</Text>
          </TouchableOpacity>
          <View style={styles.iconBubble}>
            <Ionicons name="mail-outline" size={26} color="#fff" />
          </View>
          <Text style={styles.title}>Reset Password</Text>
          <Text style={styles.subtitle}>Enter your email to receive a reset link.</Text>
          <View style={styles.form}>
            <Text style={styles.label}>Email</Text>
            <InputField iconName="mail-outline" placeholder="Enter your email" value={email} onChangeText={setEmail} keyboardType="email-address" />
          </View>
          <PrimaryButton title="Send Reset Link" onPress={handleReset} loading={loading} style={styles.btn} />
          <View style={styles.rememberBox}>
            <Text style={styles.rememberText}>Remember your password? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.linkText}>Sign in</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  bg: { flex:1, backgroundColor:colors.background },
  scroll: { flexGrow:1, alignItems:'center', justifyContent:'center', padding:spacing.lg },
  card: { backgroundColor:colors.card, borderRadius:radius.xxl, padding:spacing.xl, width:'100%', alignItems:'center' },
  backRow: { flexDirection:'row', alignItems:'center', alignSelf:'flex-start', gap:6, marginBottom:spacing.xl },
  backText: { fontSize:14, color:colors.textMuted },
  iconBubble: { width:60, height:60, borderRadius:14, backgroundColor:colors.primary, alignItems:'center', justifyContent:'center', marginBottom:spacing.md },
  title: { fontSize:24, fontWeight:'700', color:colors.white, marginBottom:6 },
  subtitle: { fontSize:14, color:colors.textMuted, textAlign:'center', marginBottom:spacing.xl, lineHeight:21 },
  form: { width:'100%', marginBottom:spacing.md },
  label: { fontSize:13, color:colors.textMuted, marginBottom:6 },
  btn: { width:'100%', marginTop:spacing.sm, marginBottom:spacing.md },
  rememberBox: { flexDirection:'row', alignItems:'center', justifyContent:'center', backgroundColor:colors.inputBg, borderRadius:radius.md, paddingVertical:14, paddingHorizontal:spacing.md, width:'100%', borderWidth:1, borderColor:colors.border },
  rememberText: { fontSize:14, color:colors.textMuted },
  linkText: { fontSize:14, fontWeight:'600', color:colors.primary },
});
