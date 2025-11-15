import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Dimensions, TouchableOpacity } from 'react-native';
import { Card, Title, Text, Button, Surface, Chip } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

const services = [
  { id: '1', name: 'Plumbing', icon: 'pipe-wrench', color: '#3b82f6' },
  { id: '2', name: 'Electrical', icon: 'lightning-bolt', color: '#f59e0b' },
  { id: '3', name: 'Cleaning', icon: 'broom', color: '#10b981' },
  { id: '4', name: 'Painting', icon: 'format-paint', color: '#ef4444' },
  { id: '5', name: 'Carpentry', icon: 'hammer', color: '#8b5cf6' },
  { id: '6', name: 'AC Repair', icon: 'air-conditioner', color: '#06b6d4' },
  { id: '7', name: 'Appliance', icon: 'washing-machine', color: '#f97316' },
  { id: '8', name: 'Beauty', icon: 'face-woman', color: '#ec4899' },
  { id: '9', name: 'Massage', icon: 'hand-heart', color: '#84cc16' },
];

export default function ModernServiceSelectionScreen({ navigation }: any) {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const toggleService = (serviceId: string) => {
    setSelectedServices(prev => 
      prev.includes(serviceId) 
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleNext = () => {
    if (selectedServices.length > 0) {
      navigation.navigate('OnboardingComplete');
    }
  };

  return (
    <LinearGradient colors={['#f8fafc', '#e2e8f0']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header with Back Button */}
        <View style={styles.header}>
          <Button
            mode="text"
            onPress={() => navigation.goBack()}
            style={styles.backButton}
            textColor="#64748b"
          >
            <MaterialCommunityIcons name="arrow-left" size={24} />
          </Button>
        </View>

        {/* Illustration */}
        <View style={styles.illustrationContainer}>
          <LinearGradient 
            colors={['#6366f1', '#8b5cf6']} 
            style={styles.illustrationCircle}
          >
            <MaterialCommunityIcons name="account-hard-hat" size={50} color="#ffffff" />
          </LinearGradient>
          
          {/* Floating Service Icons */}
          <View style={[styles.floatingElement, styles.element1]}>
            <MaterialCommunityIcons name="tools" size={16} color="#6366f1" />
          </View>
          <View style={[styles.floatingElement, styles.element2]}>
            <MaterialCommunityIcons name="lightning-bolt" size={16} color="#f59e0b" />
          </View>
          <View style={[styles.floatingElement, styles.element3]}>
            <MaterialCommunityIcons name="broom" size={16} color="#10b981" />
          </View>
        </View>

        {/* Main Content Card */}
        <Surface style={styles.mainCard} elevation={4}>
          <View style={styles.cardContent}>
            {/* Title Section */}
            <View style={styles.titleSection}>
              <Title style={styles.mainTitle}>Which one are you?</Title>
              <Text style={styles.subtitle}>
                Select the services you provide to customers
              </Text>
            </View>

            {/* Services Grid */}
            <View style={styles.servicesGrid}>
              {services.map(service => {
                const isSelected = selectedServices.includes(service.id);
                return (
                  <TouchableOpacity
                    key={service.id}
                    style={[
                      styles.serviceCard,
                      isSelected && styles.serviceCardSelected
                    ]}
                    onPress={() => toggleService(service.id)}
                    activeOpacity={0.7}
                  >
                    <LinearGradient
                      colors={isSelected 
                        ? [service.color, service.color + 'CC'] 
                        : ['#ffffff', '#ffffff']
                      }
                      style={styles.serviceCardGradient}
                    >
                      <View style={[
                        styles.serviceIcon,
                        { backgroundColor: isSelected ? '#ffffff20' : service.color + '20' }
                      ]}>
                        <MaterialCommunityIcons 
                          name={service.icon as any} 
                          size={28} 
                          color={isSelected ? '#ffffff' : service.color} 
                        />
                      </View>
                      <Text style={[
                        styles.serviceName,
                        { color: isSelected ? '#ffffff' : '#1e293b' }
                      ]}>
                        {service.name}
                      </Text>
                      
                      {isSelected && (
                        <View style={styles.checkmark}>
                          <MaterialCommunityIcons name="check" size={16} color="#ffffff" />
                        </View>
                      )}
                    </LinearGradient>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Selected Count */}
            {selectedServices.length > 0 && (
              <View style={styles.selectedCount}>
                <Chip 
                  mode="flat" 
                  style={styles.countChip}
                  textStyle={styles.countChipText}
                >
                  {selectedServices.length} service{selectedServices.length > 1 ? 's' : ''} selected
                </Chip>
              </View>
            )}

            {/* Action Button */}
            <LinearGradient 
              colors={selectedServices.length > 0 ? ['#6366f1', '#8b5cf6'] : ['#e2e8f0', '#cbd5e1']} 
              style={styles.buttonGradient}
            >
              <Button
                mode="contained"
                onPress={handleNext}
                disabled={selectedServices.length === 0}
                style={styles.actionButton}
                buttonColor="transparent"
                textColor={selectedServices.length > 0 ? "#ffffff" : "#94a3b8"}
                labelStyle={styles.buttonLabel}
              >
                Continue
              </Button>
            </LinearGradient>
          </View>
        </Surface>

        {/* Bottom Navigation Dots */}
        <View style={styles.navigationDots}>
          <View style={styles.dot} />
          <View style={styles.dot} />
          <View style={[styles.dot, styles.activeDot]} />
          <View style={styles.dot} />
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  backButton: {
    alignSelf: 'flex-start',
  },
  illustrationContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    height: 140,
    width: '100%',
    marginBottom: 40,
  },
  illustrationCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  floatingElement: {
    position: 'absolute',
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  element1: {
    top: 10,
    right: 60,
  },
  element2: {
    bottom: 20,
    left: 50,
  },
  element3: {
    top: 50,
    left: 20,
  },
  mainCard: {
    borderRadius: 24,
    backgroundColor: '#ffffff',
    marginBottom: 30,
  },
  cardContent: {
    padding: 32,
  },
  titleSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 24,
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 30,
  },
  serviceCard: {
    width: (width - 112) / 3, // 3 columns with gaps and padding
    height: 100,
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  serviceCardSelected: {
    elevation: 6,
    shadowColor: '#6366f1',
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  serviceCardGradient: {
    flex: 1,
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  serviceIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  serviceName: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  checkmark: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#ffffff30',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedCount: {
    alignItems: 'center',
    marginBottom: 20,
  },
  countChip: {
    backgroundColor: '#f0f4ff',
  },
  countChipText: {
    color: '#6366f1',
    fontWeight: '600',
  },
  buttonGradient: {
    borderRadius: 16,
    elevation: 4,
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  actionButton: {
    paddingVertical: 8,
    elevation: 0,
  },
  buttonLabel: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  navigationDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#cbd5e1',
  },
  activeDot: {
    backgroundColor: '#6366f1',
    width: 24,
  },
});
