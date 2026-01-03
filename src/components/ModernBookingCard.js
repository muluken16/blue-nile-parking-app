import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const ModernBookingCard = ({ booking, onPress }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return ['#10B981', '#059669'];
      case 'Completed': return ['#6B7280', '#4B5563'];
      case 'Cancelled': return ['#EF4444', '#DC2626'];
      default: return ['#6366F1', '#4F46E5'];
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Active': return 'time';
      case 'Completed': return 'checkmark-circle';
      case 'Cancelled': return 'close-circle';
      default: return 'bookmark';
    }
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <LinearGradient
        colors={['#FFFFFF', '#F8FAFC']}
        style={styles.cardGradient}
      >
        <View style={styles.cardHeader}>
          <View style={styles.spotInfo}>
            <Text style={styles.spotName}>{booking.spotName}</Text>
            <Text style={styles.bookingId}>#{booking.id}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(booking.status)[0] }]}>
            <Ionicons name={getStatusIcon(booking.status)} size={16} color="#FFFFFF" />
            <Text style={styles.statusText}>{booking.status}</Text>
          </View>
        </View>

        <View style={styles.cardBody}>
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Ionicons name="calendar" size={16} color="#6B7280" />
              <Text style={styles.infoText}>
                {new Date(booking.startTime).toLocaleDateString()}
              </Text>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="time" size={16} color="#6B7280" />
              <Text style={styles.infoText}>{booking.duration}h</Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Ionicons name="card" size={16} color="#6B7280" />
              <Text style={styles.infoText}>{booking.paymentMethod}</Text>
            </View>
            <View style={styles.priceContainer}>
              <Text style={styles.priceText}>ETB {booking.totalCost}</Text>
            </View>
          </View>
        </View>

        {booking.status === 'Active' && (
          <View style={styles.cardFooter}>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="qr-code" size={16} color="#6366F1" />
              <Text style={styles.actionText}>Show QR</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="navigate" size={16} color="#6366F1" />
              <Text style={styles.actionText}>Directions</Text>
            </TouchableOpacity>
          </View>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 20,
    marginBottom: 16,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  cardGradient: {
    borderRadius: 20,
    padding: 20,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  spotInfo: {
    flex: 1,
  },
  spotName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  bookingId: {
    fontSize: 14,
    color: '#6B7280',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  cardBody: {
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoText: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 8,
  },
  priceContainer: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  priceText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 16,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F4FF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  actionText: {
    fontSize: 14,
    color: '#6366F1',
    fontWeight: '600',
    marginLeft: 6,
  },
});

export default ModernBookingCard;