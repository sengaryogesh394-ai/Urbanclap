import React, { useState } from 'react';
import { StyleSheet, ScrollView, View } from 'react-native';
import { Card, Title, Button, TextInput, Text } from 'react-native-paper';
import { useAppDispatch, useAppSelector } from '@/store';
import { updateUserProfile } from '@/store/slices/authSlice';
import { authAPI } from '@/services/api';

export default function KYCUploadScreen({ navigation }: any) {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);

  const [aadharNumber, setAadharNumber] = useState(user?.kyc?.aadharNumber || '');
  const [panNumber, setPanNumber] = useState(user?.kyc?.panNumber || '');

  const handleSave = async () => {
    if (!user) {
      navigation.goBack();
      return;
    }

    const kycPayload = {
      aadharNumber,
      aadharFront: user.kyc?.aadharFront || '',
      aadharBack: user.kyc?.aadharBack || '',
      panNumber,
      panImage: user.kyc?.panImage || '',
      certificates: user.kyc?.certificates || [],
      isVerified: !!aadharNumber && !!panNumber,
      verificationDate: user.kyc?.verificationDate,
    };

    try {
      await authAPI.updateProfile({ kyc: kycPayload as any });
    } catch (e) {
      console.warn('Failed to update KYC on backend', e);
    }

    dispatch(
      updateUserProfile({
        kyc: kycPayload,
      })
    );

    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>KYC & documents</Title>
          <Text style={styles.subtitle}>Enter your Aadhaar and PAN details</Text>

          <TextInput
            label="Aadhaar number"
            value={aadharNumber}
            onChangeText={setAadharNumber}
            keyboardType="number-pad"
            style={styles.input}
          />

          <TextInput
            label="PAN number"
            value={panNumber}
            onChangeText={setPanNumber}
            autoCapitalize="characters"
            style={styles.input}
          />

          <View style={styles.actionsRow}>
            <Button mode="contained" onPress={handleSave} style={styles.saveButton}>
              Save KYC
            </Button>
          </View>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#f8fafc',
    justifyContent: 'center',
  },
  card: {
    borderRadius: 16,
    elevation: 3,
  },
  title: {
    fontSize: 20,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: '#6b7280',
    marginBottom: 16,
  },
  input: {
    marginBottom: 12,
  },
  actionsRow: {
    marginTop: 8,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  saveButton: {
    borderRadius: 999,
  },
});
