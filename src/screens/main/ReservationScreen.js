import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography } from '../../styles/theme';

const ReservationScreen = ({ navigation, route }) => {
  const { spot, duration } = route.params;
  const [selectedPayment, setSelectedPayment] = useState('mobile');
  const [isProcessing, setIsProcessing] = useState(false);

  const paymentMethods = [
    { id: 'mobile', label: 'Mobile Money', icon: 'phone-portrait', description: 'Pay with M-Birr, HelloCash' },
    { id: 'card', label: 'Credit/Debit Card', icon: 'card', description: 'Visa, Mastercard accepted' },
    { id: 'wallet', label: 'Digital Wallet', icon: 'wallet', description: 'CBE Birr, Amole' },
  ];

  const bookingDetails = {
    spotName: spot.name,
    address: spot.address,
    duration: duration.label,
    hours: duration.hours,
    pricePerHour: spot.pricePerHour,
    totalCost: duration.price,
    startTime: new Date(),
    endTime: new Date(Date.now() + duration.hours * 60 * 60 * 1000),
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      
      // Generate booking confirmation
      const bookingId = 'BN' + Date.now().toString().slice(-6);
      const qrCode = 'QR' + Math.random().toString(36).substr(2, 9).toUpperCase();
      
      Alert.alert(
        'Booking Confirmed!',
        `Your parking spot has been reserved.\nBooking ID: ${bookingId}`,
        [
          {
            text: 'View Booking',
            onPress: () => {
              navigation.reset({
                index: 1,
                routes: [
                  { name: 'Home' },
                  { name: 'Bookings' }
                ],
              });
            }
          }
        ]
      );
    }, 2000);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={colors.surface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Confirm Booking</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        {/* Booking Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Booking Summary</Text>
          
          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Parking Spot</Text>
              <Text style={styles.summaryValue}>{bookingDetails.spotName}</Text>
            </View>
            
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Location</Text>
              <Text style={styles.summaryValue}>{bookingDetails.address}</Text>
            </View>
            
            <View style={styles.summaryDivider} />
            
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Date</Text>
              <Text style={styles.summaryValue}>{formatDate(bookingDetails.startTime)}</Text>
            </View>
            
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Start Time</Text>
              <Text style={styles.summaryValue}>{formatTime(bookingDetails.startTime)}</Text>
            </View>
            
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>End Time</Text>
              <Text style={styles.summaryValue}>{formatTime(bookingDetails.endTime)}</Text>
            </View>
            
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Duration</Text>
              <Text style={styles.summaryValue}>{bookingDetails.duration}</Text>
            </View>
            
            <View style={styles.summaryDivider} />
            
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Rate</Text>
              <Text style={styles.summaryValue}>ETB {bookingDetails.pricePerHour}/hour</Text>
            </View>
            
            <View style={styles.summaryRow}>
              <Text style={styles.totalLabel}>Total Amount</Text>
              <Text style={styles.totalValue}>ETB {bookingDetails.totalCost}</Text>
            </View>
          </View>
        </View>

        {/* Payment Methods */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          
          {paymentMethods.map(method => (
            <TouchableOpacity
              key={method.id}
              style={[
                styles.paymentOption,
                selectedPayment === method.id && styles.selectedPayment
              ]}
              onPress={() => setSelectedPayment(method.id)}
            >
              <View style={styles.paymentLeft}>
                <View style={[
                  styles.paymentIcon,
                  selectedPayment === method.id && styles.selectedPaymentIcon
                ]}>
                  <Ionicons
                    name={method.icon}
                    size={24}
                    color={selectedPayment === method.id ? colors.surface : colors.primary}
                  />
                </View>
                <View style={styles.paymentInfo}>
                  <Text style={[
                    styles.paymentLabel,
                    selectedPayment === method.id && styles.selectedPaymentLabel
                  ]}>
                    {method.label}
                  </Text>
                  <Text style={styles.paymentDescription}>{method.description}</Text>
                </View>
              </View>
              <View style={[
                styles.radioButton,
                selectedPayment === method.id && styles.selectedRadio
              ]}>
                {selectedPayment === method.id && (
                  <View style={styles.radioInner} />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Terms */}
        <View style={styles.section}>
          <View style={styles.termsContainer}>
            <Ionicons name="information-circle" size={20} color={colors.primary} />
            <Text style={styles.termsText}>
              By confirming this booking, you agree to our terms and conditions. 
              Cancellation is allowed up to 30 minutes before start time.
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Action */}
      <View style={styles.bottomAction}>
        <TouchableOpacity
          style={[styles.confirmButton, isProcessing && styles.processingButton]}
          onPress={handlePayment}
          disabled={isProcessing}
        >
          {isProcessing ? (
            <View style={styles.processingContainer}>
              <Text style={styles.confirmButtonText}>Processing...</Text>
            </View>
          ) : (
            <Text style={styles.confirmButtonText}>
              Confirm & Pay ETB {bookingDetails.totalCost}
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backButton: {
    marginRight: 16,
  },
  headerTitle: {
    ...typography.h3,
    color: colors.surface,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    backgroundColor: colors.surface,
    marginBottom: 8,
    padding: 20,
  },
  sectionTitle: {
    ...typography.h3,
    marginBottom: 16,
  },
  summaryCard: {
    backgroundColor: colors.background,
    borderRadius: 12,
    padding: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  summaryLabel: {
    ...typography.body,
    color: colors.placeholder,
  },
  summaryValue: {
    ...typography.body,
    color: colors.text,
    fontWeight: '500',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: colors.placeholder,
    opacity: 0.2,
    marginVertical: 8,
  },
  totalLabel: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
  },
  totalValue: {
    ...typography.h3,
    color: colors.accent,
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.background,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedPayment: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  paymentLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  paymentIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  selectedPaymentIcon: {
    backgroundColor: colors.surface,
  },
  paymentInfo: {
    flex: 1,
  },
  paymentLabel: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
    marginBottom: 4,
  },
  selectedPaymentLabel: {
    color: colors.surface,
  },
  paymentDescription: {
    ...typography.caption,
    color: colors.placeholder,
  },
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.placeholder,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedRadio: {
    borderColor: colors.surface,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.surface,
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.background,
    borderRadius: 12,
    padding: 16,
  },
  termsText: {
    ...typography.caption,
    color: colors.text,
    marginLeft: 12,
    flex: 1,
    lineHeight: 18,
  },
  bottomAction: {
    backgroundColor: colors.surface,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: colors.background,
  },
  confirmButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  processingButton: {
    backgroundColor: colors.disabled,
    shadowOpacity: 0,
    elevation: 0,
  },
  confirmButtonText: {
    ...typography.body,
    color: colors.surface,
    fontWeight: '600',
  },
  processingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default ReservationScreen;