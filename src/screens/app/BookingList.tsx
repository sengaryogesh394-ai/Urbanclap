import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Card, Title, Text, Chip } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function BookingList({ navigation }: any) {
  const [selectedFilter, setSelectedFilter] = useState<'active' | 'completed' | 'cancelled'>('active');

  // Dummy data for now
  const activeBookings = [
    {
      id: '1',
      serviceName: 'Plumbing',
      customerName: 'John Doe',
      time: 'Today • 4:30 PM',
      address: 'Andheri West, Mumbai',
      status: 'accepted',
      amount: 750,
    },
    {
      id: '2',
      serviceName: 'AC Repair',
      customerName: 'Sarah Wilson',
      time: 'Today • 6:00 PM',
      address: 'Bandra East, Mumbai',
      status: 'on_the_way',
      amount: 1200,
    },
  ];

  const completedBookings = [
    {
      id: '3',
      serviceName: 'Cleaning',
      customerName: 'Rahul Verma',
      time: 'Yesterday • 2:00 PM',
      address: 'Powai, Mumbai',
      status: 'work_completed',
      amount: 600,
    },
  ];

  const cancelledBookings = [
    {
      id: '4',
      serviceName: 'Painting',
      customerName: 'Anita Sharma',
      time: '2 days ago • 5:00 PM',
      address: 'Thane, Mumbai',
      status: 'cancelled',
      amount: 900,
    },
  ];

  const filteredBookings =
    selectedFilter === 'active'
      ? activeBookings
      : selectedFilter === 'completed'
      ? completedBookings
      : cancelledBookings;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'accepted':
        return '#3b82f6';
      case 'on_the_way':
        return '#f59e0b';
      case 'arrived':
        return '#8b5cf6';
      case 'work_started':
        return '#10b981';
      case 'work_completed':
        return '#059669';
      case 'cancelled':
        return '#ef4444';
      default:
        return '#64748b';
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <LinearGradient colors={['#6366f1', '#8b5cf6']} style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerTextBlock}>
            <Text style={styles.headerTitle}>Bookings</Text>
            <Text style={styles.headerSubtitle}>
              See your active and recent bookings in one place.
            </Text>
          </View>
          <View style={styles.headerIconBlock}>
            <View style={styles.headerIconCircle}>
              <MaterialCommunityIcons name="clipboard-list" size={28} color="#ffffff" />
            </View>
          </View>
        </View>
      </LinearGradient>

      {/* Summary cards */}
      <View style={styles.summaryRow}>
        <Card style={styles.summaryCard}>
          <Card.Content>
            <Text style={styles.summaryLabel}>Active</Text>
            <Text style={styles.summaryValue}>{activeBookings.length}</Text>
          </Card.Content>
        </Card>
        <Card style={styles.summaryCard}>
          <Card.Content>
            <Text style={styles.summaryLabel}>Completed</Text>
            <Text style={styles.summaryValue}>{completedBookings.length}</Text>
          </Card.Content>
        </Card>
      </View>

      <View style={styles.summaryRow}>
        <Card style={styles.summaryCard}>
          <Card.Content>
            <Text style={styles.summaryLabel}>Cancelled</Text>
            <Text style={styles.summaryValue}>{cancelledBookings.length}</Text>
          </Card.Content>
        </Card>
        <Card style={styles.summaryCard}>
          <Card.Content>
            <Text style={styles.summaryLabel}>Total</Text>
            <Text style={styles.summaryValue}>
              {activeBookings.length + completedBookings.length + cancelledBookings.length}
            </Text>
          </Card.Content>
        </Card>
      </View>

      {/* Filters */}
      <View style={styles.filterRow}>
        <Chip
          style={selectedFilter === 'active' ? styles.filterChip : styles.filterChipMuted}
          textStyle={selectedFilter === 'active' ? undefined : styles.filterChipTextMuted}
          selected={selectedFilter === 'active'}
          onPress={() => setSelectedFilter('active')}
        >
          Active
        </Chip>
        <Chip
          style={selectedFilter === 'completed' ? styles.filterChip : styles.filterChipMuted}
          textStyle={selectedFilter === 'completed' ? undefined : styles.filterChipTextMuted}
          selected={selectedFilter === 'completed'}
          onPress={() => setSelectedFilter('completed')}
        >
          Completed
        </Chip>
        <Chip
          style={selectedFilter === 'cancelled' ? styles.filterChip : styles.filterChipMuted}
          textStyle={selectedFilter === 'cancelled' ? undefined : styles.filterChipTextMuted}
          selected={selectedFilter === 'cancelled'}
          onPress={() => setSelectedFilter('cancelled')}
        >
          Cancelled
        </Chip>
      </View>

      {/* Booking list */}
      <Card style={styles.sectionCard}>
        <Card.Content>
          {filteredBookings.length === 0 ? (
            <View style={styles.emptyState}>
              <MaterialCommunityIcons
                name="clipboard-list-outline"
                size={60}
                color="#94a3b8"
              />
              <Text style={styles.emptyTitle}>
                {selectedFilter === 'active'
                  ? 'No active bookings'
                  : selectedFilter === 'completed'
                  ? 'No completed bookings'
                  : 'No cancelled bookings'}
              </Text>
              <Text style={styles.emptyText}>
                {selectedFilter === 'active'
                  ? 'When customers book you, they will appear here.'
                  : 'There are no bookings in this category yet.'}
              </Text>
            </View>
          ) : (
            <View style={styles.bookingList}>
              {filteredBookings.map((booking: any) => (
                <TouchableOpacity
                  key={booking.id}
                  style={styles.bookingItem}
                  activeOpacity={0.85}
                  onPress={() => navigation.navigate('BookingDetail', { bookingId: booking.id })}
                >
                  <View style={styles.bookingLeft}>
                    <Text style={styles.bookingService}>{booking.serviceName}</Text>
                    <Text style={styles.bookingCustomer}>{booking.customerName}</Text>
                    <View style={styles.bookingMetaRow}>
                      <MaterialCommunityIcons
                        name="clock-outline"
                        size={14}
                        color="#9ca3af"
                      />
                      <Text style={styles.bookingMetaText}>{booking.time}</Text>
                    </View>
                    <View style={styles.bookingMetaRow}>
                      <MaterialCommunityIcons
                        name="map-marker"
                        size={14}
                        color="#9ca3af"
                      />
                      <Text style={styles.bookingMetaText}>{booking.address}</Text>
                    </View>
                  </View>
                  <View style={styles.bookingRight}>
                    <Chip
                      style={[
                        styles.statusChip,
                        { backgroundColor: getStatusColor(booking.status) + '20' },
                      ]}
                      textStyle={{ color: getStatusColor(booking.status), fontSize: 11 }}
                    >
                      {booking.status.replace('_', ' ')}
                    </Chip>
                    <Text style={styles.bookingAmount}>₹{booking.amount}</Text>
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
  summaryRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginTop: 12,
    gap: 12,
  },
  summaryCard: {
    flex: 1,
    borderRadius: 12,
    elevation: 2,
    backgroundColor: '#ffffff',
  },
  summaryLabel: {
    fontSize: 12,
    color: '#6b7280',
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginTop: 4,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    marginTop: 12,
    marginBottom: 4,
  },
  filterChip: {
    backgroundColor: '#6366f1',
  },
  filterChipMuted: {
    backgroundColor: '#e5e7eb',
  },
  filterChipTextMuted: {
    color: '#4b5563',
  },
  sectionCard: {
    marginHorizontal: 16,
    marginTop: 8,
    borderRadius: 12,
    elevation: 2,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#64748b',
    marginTop: 15,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: '#94a3b8',
    textAlign: 'center',
    lineHeight: 20,
  },
  bookingList: {
    gap: 10,
  },
  bookingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 12,
  },
  bookingLeft: {
    flex: 1,
    paddingRight: 8,
  },
  bookingService: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
  },
  bookingCustomer: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 2,
  },
  bookingMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  bookingMetaText: {
    fontSize: 12,
    color: '#9ca3af',
  },
  bookingRight: {
    alignItems: 'flex-end',
  },
  statusChip: {
    marginBottom: 4,
  },
  bookingAmount: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
});
