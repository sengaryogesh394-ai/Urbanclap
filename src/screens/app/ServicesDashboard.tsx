import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Card, Title, Text, Button, Chip } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function ServicesDashboard({ navigation }: any) {
  // In a real app these would come from the store / API
  const currentServices = [
    { id: '1', name: 'Plumbing', icon: 'pipe-wrench', basePrice: 500, isActive: true },
    { id: '2', name: 'Electrical', icon: 'lightning-bolt', basePrice: 400, isActive: true },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <LinearGradient colors={['#6366f1', '#8b5cf6']} style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerTextBlock}>
            <Text style={styles.headerTitle}>Your Services</Text>
            <Text style={styles.headerSubtitle}>
              Manage what you offer and keep your catalog up to date.
            </Text>
          </View>
          <View style={styles.headerIconBlock}>
            <View style={styles.headerIconCircle}>
              <MaterialCommunityIcons name="briefcase" size={28} color="#ffffff" />
            </View>
          </View>
        </View>
      </LinearGradient>

      {/* Add Services */}
      <Card style={styles.sectionCard}>
        <Card.Content>
          <View style={styles.sectionHeader}>
            <Title style={styles.sectionTitle}>Add Services</Title>
            <Text style={styles.sectionSubtitle}>Grow your business with more categories</Text>
          </View>

          <TouchableOpacity
            style={styles.addServiceCard}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('ServiceSelection')}
          >
            <View style={styles.addServiceIconWrapper}>
              <MaterialCommunityIcons name="plus-circle" size={28} color="#6366f1" />
            </View>
            <View style={styles.addServiceTextBlock}>
              <Text style={styles.addServiceTitle}>Browse & add new services</Text>
              <Text style={styles.addServiceSubtitle}>
                Open the selection screen to choose more services to offer.
              </Text>
            </View>
            <MaterialCommunityIcons name="chevron-right" size={24} color="#64748b" />
          </TouchableOpacity>
        </Card.Content>
      </Card>

      {/* Current Services */}
      <Card style={styles.sectionCard}>
        <Card.Content>
          <View style={styles.sectionHeader}>
            <Title style={styles.sectionTitle}>Current Services</Title>
            <Chip style={styles.countChip}>{currentServices.length}</Chip>
          </View>

          {currentServices.length === 0 ? (
            <View style={styles.emptyState}>
              <MaterialCommunityIcons
                name="briefcase-outline"
                size={60}
                color="#94a3b8"
              />
              <Text style={styles.emptyTitle}>No services added yet</Text>
              <Text style={styles.emptyText}>
                Tap "Add Services" above to start adding categories you provide.
              </Text>
            </View>
          ) : (
            <View style={styles.servicesList}>
              {currentServices.map(service => (
                <TouchableOpacity
                  key={service.id}
                  style={styles.serviceItem}
                  activeOpacity={0.85}
                >
                  <View style={styles.serviceLeft}>
                    <View style={styles.serviceIconCircle}>
                      <MaterialCommunityIcons
                        name={service.icon as any}
                        size={22}
                        color="#6366f1"
                      />
                    </View>
                    <View style={styles.serviceTextBlock}>
                      <Text style={styles.serviceName}>{service.name}</Text>
                      <Text style={styles.serviceMeta}>Base price: ₹{service.basePrice}</Text>
                    </View>
                  </View>
                  <View style={styles.serviceRight}>
                    <Chip
                      style={[styles.statusChip, service.isActive ? styles.activeChip : styles.inactiveChip]}
                      textStyle={service.isActive ? styles.activeChipText : styles.inactiveChipText}
                    >
                      {service.isActive ? 'Active' : 'Inactive'}
                    </Chip>
                    <Button
                      mode="text"
                      compact
                      onPress={() => {}}
                      labelStyle={styles.editLabel}
                    >
                      Edit
                    </Button>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    paddingTop: 40,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTextBlock: {
    flex: 1,
    paddingRight: 12,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#e5e7eb',
    lineHeight: 20,
  },
  headerIconBlock: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerIconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    borderColor: '#a5b4fc',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#818cf8',
  },
  sectionCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    elevation: 3,
    borderRadius: 12,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  sectionSubtitle: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 4,
  },
  addServiceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  addServiceIconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#eef2ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  addServiceTextBlock: {
    flex: 1,
  },
  addServiceTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  addServiceSubtitle: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 28,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#64748b',
    marginTop: 12,
    marginBottom: 4,
  },
  emptyText: {
    fontSize: 13,
    color: '#94a3b8',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 12,
  },
  servicesList: {
    gap: 10,
  },
  serviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  serviceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  serviceIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#eef2ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  serviceTextBlock: {
    flex: 1,
  },
  serviceName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  serviceMeta: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },
  serviceRight: {
    alignItems: 'flex-end',
    marginLeft: 8,
  },
  statusChip: {
    marginBottom: 4,
  },
  activeChip: {
    backgroundColor: '#dcfce7',
  },
  inactiveChip: {
    backgroundColor: '#fee2e2',
  },
  activeChipText: {
    color: '#16a34a',
    fontSize: 11,
    fontWeight: '600',
  },
  inactiveChipText: {
    color: '#b91c1c',
    fontSize: 11,
    fontWeight: '600',
  },
  editLabel: {
    fontSize: 12,
    color: '#6366f1',
    fontWeight: '600',
  },
  countChip: {
    backgroundColor: '#6366f1',
  },
});
