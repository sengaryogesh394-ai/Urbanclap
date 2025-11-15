import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Title, Text, Checkbox, Button } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';

const services = [
  { id: '1', name: 'Plumbing', icon: '🔧' },
  { id: '2', name: 'Electrical', icon: '⚡' },
  { id: '3', name: 'Cleaning', icon: '🧹' },
  { id: '4', name: 'Painting', icon: '🎨' },
  { id: '5', name: 'Carpentry', icon: '🔨' },
  { id: '6', name: 'AC Repair', icon: '❄️' },
];

export default function ServiceSelectionScreen({ navigation }: any) {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const toggleService = (serviceId: string) => {
    setSelectedServices(prev => 
      prev.includes(serviceId) 
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleNext = () => {
    // Skip to dashboard for demo
    navigation.navigate('OnboardingComplete');
  };

  return (
    <LinearGradient colors={['#6366f1', '#8b5cf6']} style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          <Card style={styles.card}>
            <Card.Content>
              <Title style={styles.title}>Select Your Services</Title>
              <Text style={styles.subtitle}>Choose the services you provide</Text>
              
              {services.map(service => (
                <View key={service.id} style={styles.serviceItem}>
                  <Checkbox
                    status={selectedServices.includes(service.id) ? 'checked' : 'unchecked'}
                    onPress={() => toggleService(service.id)}
                  />
                  <Text style={styles.serviceText}>
                    {service.icon} {service.name}
                  </Text>
                </View>
              ))}
              
              <Button
                mode="contained"
                onPress={handleNext}
                style={styles.button}
                disabled={selectedServices.length === 0}
              >
                Complete Setup
              </Button>
            </Card.Content>
          </Card>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingTop: 50,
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
  serviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  serviceText: {
    fontSize: 16,
    marginLeft: 12,
  },
  button: {
    paddingVertical: 8,
    marginTop: 20,
  },
});
