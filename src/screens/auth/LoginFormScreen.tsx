import React, { useState } from 'react';
import { View, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { Card, Title, Text, TextInput, Button } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Video, ResizeMode } from 'expo-av';
import { useAppDispatch } from '@/store';
import { setUser } from '@/store/slices/authSlice';

const { width, height } = Dimensions.get('window');

export default function LoginFormScreen({ navigation }: any) {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [phoneFocused, setPhoneFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const dispatch = useAppDispatch();

  const handleLogin = () => {
    if (phone.length >= 10 && password.length >= 6) {
      // Create demo user for direct login
      const demoUser = {
        id: '1',
        name: 'Yogesh Thakur',
        email: 'yogesh@urbanvendor.com',
        phone: phone,
        profileImage: undefined,
        isOnline: false,
        rating: 4.8,
        totalJobs: 156,
        joinDate: new Date().toISOString(),
        services: [
          {
            id: '1',
            name: 'Plumbing',
            icon: '🔧',
            basePrice: 500,
            variants: [],
            isActive: true,
          },
          {
            id: '2',
            name: 'Electrical',
            icon: '⚡',
            basePrice: 400,
            variants: [],
            isActive: true,
          },
        ],
        workingHours: {
          monday: { isWorking: true, startTime: '09:00', endTime: '18:00' },
          tuesday: { isWorking: true, startTime: '09:00', endTime: '18:00' },
          wednesday: { isWorking: true, startTime: '09:00', endTime: '18:00' },
          thursday: { isWorking: true, startTime: '09:00', endTime: '18:00' },
          friday: { isWorking: true, startTime: '09:00', endTime: '18:00' },
          saturday: { isWorking: true, startTime: '10:00', endTime: '16:00' },
          sunday: { isWorking: false, startTime: '00:00', endTime: '00:00' },
        },
        location: {
          latitude: 19.0760,
          longitude: 72.8777,
          address: '123 Main Street, Andheri West',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400001',
        },
        kyc: {
          aadharNumber: '1234-5678-9012',
          aadharFront: '',
          aadharBack: '',
          panNumber: 'ABCDE1234F',
          panImage: '',
          certificates: [],
          isVerified: true,
          verificationDate: new Date().toISOString(),
        },
        bankDetails: {
          accountNumber: '1234567890',
          ifscCode: 'HDFC0001234',
          accountHolderName: 'Yogesh Thakur',
          bankName: 'HDFC Bank',
          isVerified: true,
        },
        workingRadius: 10,
        experience: 5,
        isVerified: true,
        earnings: {
          totalEarnings: 125000,
          todayEarnings: 1250,
          weekEarnings: 8500,
          monthEarnings: 32000,
          pendingAmount: 2500,
          lastPayoutDate: new Date().toISOString(),
        },
      };

      // Direct login - go to dashboard
      dispatch(setUser(demoUser));
      console.log('✅ Direct login successful!');
    }
  };

  const handleSignup = () => {
    // Go to vendor registration flow
    navigation.navigate('VendorSignup');
  };

  const isFormValid = phone.length >= 10 && password.length >= 6;

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#ffffff', '#f8fafc']} style={styles.background} />
      
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.headerSection}>
          <View style={styles.illustrationContainer}>
            <Video
              source={{ uri: 'https://res.cloudinary.com/dosplgqif/video/upload/v1763203831/userlogin_y9br8d.mp4' }}
              style={styles.loginVideo}
              resizeMode={ResizeMode.COVER}
              shouldPlay
              isLooping
              isMuted
            />
          </View>
          
          <Title style={styles.title}>Welcome Back</Title>
          <Text style={styles.subtitle}>Sign in to your vendor account</Text>
        </View>

        {/* Login Form Card */}
        <Card style={styles.formCard} elevation={2}>
          <Card.Content style={styles.cardContent}>
            {/* Phone Input */}
            <View style={styles.inputSection}>
              <Text style={styles.inputLabel}>Mobile Number</Text>
              <View style={[styles.inputContainer, phoneFocused && styles.inputContainerFocused]}>
                <View style={styles.countryCode}>
                  <Text style={styles.countryText}>🇮🇳 +91</Text>
                </View>
                <TextInput
                  mode="flat"
                  value={phone}
                  onChangeText={setPhone}
                  onFocus={() => setPhoneFocused(true)}
                  onBlur={() => setPhoneFocused(false)}
                  keyboardType="phone-pad"
                  maxLength={10}
                  placeholder="Enter mobile number"
                  style={styles.textInput}
                  underlineColor="transparent"
                  activeUnderlineColor="transparent"
                  contentStyle={styles.inputContent}
                />
              </View>
            </View>

            {/* Password Input */}
            <View style={styles.inputSection}>
              <Text style={styles.inputLabel}>Password</Text>
              <View style={[styles.inputContainer, passwordFocused && styles.inputContainerFocused]}>
                <TextInput
                  mode="flat"
                  value={password}
                  onChangeText={setPassword}
                  onFocus={() => setPasswordFocused(true)}
                  onBlur={() => setPasswordFocused(false)}
                  secureTextEntry={!showPassword}
                  placeholder="Enter password"
                  style={styles.passwordInput}
                  underlineColor="transparent"
                  activeUnderlineColor="transparent"
                  contentStyle={styles.inputContent}
                />
                <TouchableOpacity
                  style={styles.eyeButton}
                  onPress={() => setShowPassword(!showPassword)}
                >
                  <MaterialCommunityIcons 
                    name={showPassword ? "eye-off" : "eye"} 
                    size={20} 
                    color="#64748b" 
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Login Button */}
            <TouchableOpacity
              style={[
                styles.loginButton,
                isFormValid && styles.loginButtonActive
              ]}
              onPress={handleLogin}
              disabled={!isFormValid}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={isFormValid ? ['#8B80F8', '#A599FF'] : ['#e2e8f0', '#cbd5e1']}
                style={styles.buttonGradient}
              >
                <Text style={[
                  styles.buttonText,
                  isFormValid && styles.buttonTextActive
                ]}>
                  Sign In
                </Text>
              </LinearGradient>
            </TouchableOpacity>

            {/* Forgot Password */}
            <TouchableOpacity style={styles.forgotButton}>
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>
          </Card.Content>
        </Card>

        {/* Signup Section */}
        <View style={styles.signupSection}>
          <Text style={styles.signupText}>
            Don't have an account?{' '}
          </Text>
          <TouchableOpacity onPress={handleSignup} style={styles.signupButton}>
            <Text style={styles.signupLink}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 22,
    paddingBottom: 12,
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: 28,
  },
  illustrationContainer: {
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 12,
    elevation: 1,
    shadowColor: '#ffffff',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  loginVideo: {
    width: 250,
    height: 200,
    borderRadius: 12,
    overflow: 'hidden',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
  },
  formCard: {
    borderRadius: 20,
    backgroundColor: '#ffffff',
    marginBottom: 12,
  },
  cardContent: {
    padding: 24,
  },
  inputSection: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 12,
  },
  inputContainer: {
    flexDirection: 'row',
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    overflow: 'hidden',
  },
  inputContainerFocused: {
    borderColor: '#8B80F8',
    backgroundColor: '#f0f4ff',
  },
  countryCode: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    justifyContent: 'center',
    borderRightWidth: 1,
    borderRightColor: '#e2e8f0',
  },
  countryText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
  },
  textInput: {
    flex: 1,
    backgroundColor: 'transparent',
    fontSize: 16,
  },
  passwordInput: {
    flex: 1,
    backgroundColor: 'transparent',
    fontSize: 16,
    paddingRight: 50,
  },
  inputContent: {
    fontSize: 16,
    color: '#1e293b',
  },
  eyeButton: {
    position: 'absolute',
    right: 16,
    top: 16,
    padding: 4,
  },
  loginButton: {
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 10,
  },
  loginButtonActive: {
    elevation: 4,
    shadowColor: '#8B80F8',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  buttonGradient: {
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#94a3b8',
  },
  buttonTextActive: {
    color: '#ffffff',
  },
  forgotButton: {
    alignItems: 'center',
    marginTop: 16,
  },
  forgotText: {
    fontSize: 14,
    color: '#8B80F8',
    fontWeight: '600',
  },
  signupSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    paddingBottom: 8,
  },
  signupText: {
    fontSize: 16,
    color: '#64748b',
  },
  signupButton: {
    marginLeft: 4,
  },
  signupLink: {
    fontSize: 16,
    color: '#8B80F8',
    fontWeight: 'bold',
  },
});
