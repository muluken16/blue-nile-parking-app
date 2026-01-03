import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography } from '../../styles/theme';
import { userBookings, parkingSpots } from '../../data/parkingSpots';

const BookingsScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('active');
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    // Simulate refresh
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const getBookingsByStatus = (status) => {
    if (status === 'active') {
      return userBookings.filter(booking => booking.status === 'Active');
    }
    return userBookings.filter(booking => booking.status !== 'Active');
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
      time: date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }),
    };
  };

  const getTimeRemaining = (endTime) => {
    const now = new Date();
    const end = new Date(endTime);
    const diff = end - now;
    
    if (diff <= 0) return 'Expired';
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 0) {
      return `${hours}h ${minutes}m remaining`;
    }
    return `${minutes}m remaining`;
  };

  const handleExtendBooking = (booking) => {
    Alert.alert(
      'Extend Booking',
      `Extend parking at ${booking.spotName}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Extend 1 Hour',
          onPress: () => {
            Alert.alert('Success', 'Booking extended by 1 hour');
          },
        },
      ]
    );
  };

  const handleCancelBooking = (booking) => {
    Alert.alert(
      'Cancel Booking',
      `Are you sure you want to cancel your booking at ${booking.spotName}?`,
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Cancelled', 'Your booking has been cancelled');
          },
        },
      ]
    );
  };

  const handleRebookSpot = (booking) => {
    const spot = parkingSpots.find(s => s.id === booking.spotId);
    if (spot) {
      navigation.navigate('Home', {
        screen: 'ParkingDetails',
        params: { spot },
      });
    }
  };

  const renderBookingCard = (booking) => {
    const startDateTime = formatDateTime(booking.startTime);
    const endDateTime = formatDateTime(booking.endTime);
    const isActive = booking.status === 'Active';

    return (
      <View key={booking.id} style={styles.bookingCard}>
        <View style={styles.bookingHeader}>
          <View style={styles.bookingInfo}>
            <Text style={styles.spotName}>{booking.spotName}</Text>
            <View style={[
              styles.statusBadge,
              booking.status === 'Active' && styles.activeBadge,
              booking.status === 'Completed' && styles.completedBadge,
              booking.status === 'Expired' && styles.expiredBadge,
            ]}>
              <Text style={styles.statusText}>{booking.status}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.qrButton}>
            <Ionicons name="qr-code" size={24} color={colors.primary} />
          </TouchableOpacity>
        </View>

        <View style={styles.bookingDetails}>
          <View style={styles.timeContainer}>
            <View style={styles.timeItem}>
              <Text style={styles.timeLabel}>Start</Text>
              <Text style={styles.timeValue}>{startDateTime.time}</Text>
              <Text style={styles.dateValue}>{startDateTime.date}</Text>
            </View>
            <View style={styles.timeDivider}>
              <Ionicons name="arrow-forward" size={16} color={colors.placeholder} />
            </View>
            <View style={styles.timeItem}>
              <Text style={styles.timeLabel}>End</Text>
              <Text style={styles.timeValue}>{endDateTime.time}</Text>
              <Text style={styles.dateValue}>{endDateTime.date}</Text>
            </View>
          </View>

          {isActive && (
            <View style={styles.remainingTime}>
              <Ionicons name="time" size={16} color={colors.accent} />
              <Text style={styles.remainingTimeText}>
                {getTimeRemaining(booking.endTime)}
              </Text>
            </View>
          )}

          <View style={styles.bookingFooter}>
            <View style={styles.costInfo}>
              <Text style={styles.durationText}>{booking.duration} hours</Text>
              <Text style={styles.costText}>ETB {booking.totalCost}</Text>
            </View>
            <Text style={styles.paymentMethod}>{booking.paymentMethod}</Text>
          </View>
        </View>

        <View style={styles.bookingActions}>
          {isActive ? (
            <>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => handleExtendBooking(booking)}
              >
                <Ionicons name="time" size={16} color={colors.primary} />
                <Text style={styles.actionButtonText}>Extend</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionButton, styles.cancelButton]}
                onPress={() => handleCancelBooking(booking)}
              >
                <Ionicons name="close-circle" size={16} color={colors.error} />
                <Text style={[styles.actionButtonText, styles.cancelButtonText]}>
                  Cancel
                </Text>
              </TouchableOpacity>
            </>
          ) : (
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => handleRebookSpot(booking)}
            >
              <Ionicons name="refresh" size={16} color={colors.primary} />
              <Text style={styles.actionButtonText}>Book Again</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  const activeBookings = getBookingsByStatus('active');
  const historyBookings = getBookingsByStatus('history');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Bookings</Text>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'active' && styles.activeTab]}
          onPress={() => setActiveTab('active')}
        >
          <Text style={[
            styles.tabText,
            activeTab === 'active' && styles.activeTabText
          ]}>
            Active ({activeBookings.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'history' && styles.activeTab]}
          onPress={() => setActiveTab('history')}
        >
          <Text style={[
            styles.tabText,
            activeTab === 'history' && styles.activeTabText
          ]}>
            History ({historyBookings.length})
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {activeTab === 'active' ? (
          activeBookings.length > 0 ? (
            activeBookings.map(renderBookingCard)
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="car" size={64} color={colors.placeholder} />
              <Text style={styles.emptyTitle}>No Active Bookings</Text>
              <Text style={styles.emptyText}>
                You don't have any active parking reservations
              </Text>
              <TouchableOpacity
                style={styles.findParkingButton}
                onPress={() => navigation.navigate('Home')}
              >
                <Text style={styles.findParkingButtonText}>Find Parking</Text>
              </TouchableOpacity>
            </View>
          )
        ) : (
          historyBookings.length > 0 ? (
            historyBookings.map(renderBookingCard)
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="time" size={64} color={colors.placeholder} />
              <Text style={styles.emptyTitle}>No Booking History</Text>
              <Text style={styles.emptyText}>
                Your completed bookings will appear here
              </Text>
            </View>
          )
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.surface,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  title: {
    ...typography.h2,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
    marginHorizontal: 4,
  },
  activeTab: {
    backgroundColor: colors.primary,
  },
  tabText: {
    ...typography.body,
    color: colors.placeholder,
  },
  activeTabText: {
    color: colors.surface,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
    padding: 20,
  },
  bookingCard: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  bookingInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  spotName: {
    ...typography.h3,
    flex: 1,
    marginRight: 12,
  },
  statusBadge: {
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  activeBadge: {
    backgroundColor: colors.success,
  },
  completedBadge: {
    backgroundColor: colors.primary,
  },
  expiredBadge: {
    backgroundColor: colors.disabled,
  },
  statusText: {
    fontSize: 12,
    color: colors.surface,
    fontWeight: '600',
  },
  qrButton: {
    padding: 4,
  },
  bookingDetails: {
    marginBottom: 16,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  timeItem: {
    alignItems: 'center',
    flex: 1,
  },
  timeLabel: {
    ...typography.caption,
    color: colors.placeholder,
    marginBottom: 4,
  },
  timeValue: {
    ...typography.body,
    fontWeight: '600',
    marginBottom: 2,
  },
  dateValue: {
    ...typography.caption,
    color: colors.placeholder,
  },
  timeDivider: {
    paddingHorizontal: 16,
  },
  remainingTime: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
    borderRadius: 8,
    paddingVertical: 8,
    marginBottom: 12,
  },
  remainingTimeText: {
    ...typography.body,
    color: colors.accent,
    fontWeight: '600',
    marginLeft: 4,
  },
  bookingFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  costInfo: {
    alignItems: 'flex-start',
  },
  durationText: {
    ...typography.caption,
    color: colors.placeholder,
  },
  costText: {
    ...typography.body,
    color: colors.accent,
    fontWeight: '600',
  },
  paymentMethod: {
    ...typography.caption,
    color: colors.placeholder,
  },
  bookingActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: colors.background,
    paddingTop: 16,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  cancelButton: {
    backgroundColor: 'transparent',
  },
  actionButtonText: {
    ...typography.body,
    color: colors.primary,
    marginLeft: 4,
    fontWeight: '500',
  },
  cancelButtonText: {
    color: colors.error,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    ...typography.h3,
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    ...typography.body,
    color: colors.placeholder,
    textAlign: 'center',
    marginBottom: 24,
  },
  findParkingButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  findParkingButtonText: {
    ...typography.body,
    color: colors.surface,
    fontWeight: '600',
  },
});

export default BookingsScreen;