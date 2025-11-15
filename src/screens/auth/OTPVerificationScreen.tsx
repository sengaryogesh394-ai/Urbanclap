import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Title, Text, TextInput, Button } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';

export default function OTPVerificationScreen({ navigation, route }: any) {
  const [otp, setOtp] = useState('');
  const { phone } = route.params;

  const handleVerifyOTP = () => {
    if (otp.length === 6) {
      // For demo, accept any 6-digit OTP
      navigation.navigate('ProfileSetup');
    }
  };

  return (
    <LinearGradient colors={['#6366f1', '#8b5cf6']} style={styles.container}>
      <View style={styles.content}>
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.title}>Verify OTP</Title>
            <Text style={styles.subtitle}>
              Enter the 6-digit code sent to {phone}
            </Text>
            
            <TextInput
              label="Enter OTP"
              value={otp}
              onChangeText={setOtp}
              keyboardType="number-pad"
              maxLength={6}
              style={styles.input}
            />
            
            <Button
              mode="contained"
              onPress={handleVerifyOTP}
              style={styles.button}
              disabled={otp.length !== 6}
            >
              Verify OTP
            </Button>
            
            <Button
              mode="text"
              onPress={() => {}}
              style={styles.resendButton}
            >
              Resend OTP
            </Button>
          </Card.Content>
        </Card>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    elevation: 8,
    borderRadius: 16,
  },
  title: {
    textAlign: 'center',
    marginBottom: 8,
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 30,
    color: '#64748b',
  },
  input: {
    marginBottom: 20,
    textAlign: 'center',
    fontSize: 24,
    letterSpacing: 8,
  },
  button: {
    paddingVertical: 8,
    marginBottom: 16,
  },
  resendButton: {
    // Additional styling if needed
  },
});
