import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography } from '../../styles/theme';

const { width, height } = Dimensions.get('window');

const QRScannerScreen = ({ navigation }) => {
  const [scanned, setScanned] = useState(false);

  const handleBarCodeScanned = ({ type, data }) => {
    setScanned(true);
    
    // Simulate QR code processing
    if (data.startsWith('BLUENILE_PARKING_')) {
      // Valid parking QR code
      const spotId = data.replace('BLUENILE_PARKING_', '');
      
      Alert.alert(
        'QR Code Scanned',
        `Parking spot detected: ${spotId}`,
        [
          {
            text: 'Cancel',
            onPress: () => setScanned(false),
            style: 'cancel',
          },
          {
            text: 'Quick Book',
            onPress: () => handleQuickBooking(spotId),
          },
        ]
      );
    } else {
      // Invalid QR code
      Alert.alert(
        'Invalid QR Code',
        'This QR code is not recognized as a BlueNile Parking code.',
        [
          {
            text: 'Try Again',
            onPress: () => setScanned(false),
          },
        ]
      );
    }
  };

  const handleQuickBooking = (spotId) => {
    // TODO: Implement quick booking logic
    Alert.alert(
      'Quick Booking',
      'Quick booking feature will be implemented here.',
      [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  const simulateQRScan = () => {
    const mockQRCode = 'BLUENILE_PARKING_001';
    handleBarCodeScanned({ type: 'qr', data: mockQRCode });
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
        <Text style={styles.headerTitle}>Scan QR Code</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.cameraContainer}>
        <View style={styles.cameraPlaceholder}>
          <Ionicons name="qr-code" size={120} color={colors.placeholder} />
          <Text style={styles.placeholderTitle}>QR Code Scanner</Text>
          <Text style={styles.placeholderText}>
            Camera functionality will be available when camera permissions are enabled
          </Text>
          
          <TouchableOpacity
            style={styles.simulateButton}
            onPress={simulateQRScan}
          >
            <Text style={styles.simulateButtonText}>Simulate QR Scan</Text>
          </TouchableOpacity>
        </View>

        {/* Instructions */}
        <View style={styles.instructionsContainer}>
          <Text style={styles.instructionsTitle}>Scan Parking QR Code</Text>
          <Text style={styles.instructionsText}>
            Position the QR code within the frame to scan
          </Text>
        </View>
      </View>

      {/* Manual Entry Option */}
      <View style={styles.bottomSection}>
        <TouchableOpacity
          style={styles.manualButton}
          onPress={() => {
            Alert.alert(
              'Manual Entry',
              'Enter parking spot code manually',
              [
                {
                  text: 'Cancel',
                  style: 'cancel',
                },
                {
                  text: 'Enter Code',
                  onPress: () => {
                    // TODO: Implement manual code entry
                    console.log('Manual code entry');
                  },
                },
              ]
            );
          }}
        >
          <Ionicons name="keypad" size={20} color={colors.primary} />
          <Text style={styles.manualButtonText}>Enter Code Manually</Text>
        </TouchableOpacity>

        {scanned && (
          <TouchableOpacity
            style={styles.scanAgainButton}
            onPress={() => setScanned(false)}
          >
            <Text style={styles.scanAgainButtonText}>Scan Again</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.text,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    ...typography.h3,
    color: colors.surface,
  },
  flashButton: {
    padding: 4,
  },
  placeholder: {
    width: 24,
  },
  cameraContainer: {
    flex: 1,
    position: 'relative',
  },
  cameraPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.text,
    paddingHorizontal: 40,
  },
  placeholderTitle: {
    ...typography.h2,
    color: colors.surface,
    marginTop: 20,
    marginBottom: 16,
    textAlign: 'center',
  },
  placeholderText: {
    ...typography.body,
    color: colors.surface,
    textAlign: 'center',
    opacity: 0.8,
    marginBottom: 30,
  },
  simulateButton: {
    backgroundColor: colors.accent,
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  simulateButtonText: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanArea: {
    width: 250,
    height: 250,
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderColor: colors.accent,
    borderWidth: 4,
  },
  topLeft: {
    top: 0,
    left: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
  },
  topRight: {
    top: 0,
    right: 0,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderRightWidth: 0,
    borderTopWidth: 0,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderLeftWidth: 0,
    borderTopWidth: 0,
  },
  instructionsContainer: {
    position: 'absolute',
    bottom: 100,
    left: 20,
    right: 20,
    alignItems: 'center',
  },
  instructionsTitle: {
    ...typography.h3,
    color: colors.surface,
    marginBottom: 8,
    textAlign: 'center',
  },
  instructionsText: {
    ...typography.body,
    color: colors.surface,
    textAlign: 'center',
    opacity: 0.8,
  },
  bottomSection: {
    backgroundColor: colors.surface,
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  manualButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
    borderRadius: 12,
    paddingVertical: 16,
    marginBottom: 12,
  },
  manualButtonText: {
    ...typography.body,
    color: colors.primary,
    marginLeft: 8,
    fontWeight: '600',
  },
  scanAgainButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  scanAgainButtonText: {
    ...typography.body,
    color: colors.surface,
    fontWeight: '600',
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  message: {
    ...typography.body,
    color: colors.text,
    textAlign: 'center',
    marginTop: 16,
  },
  permissionButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 12,
    marginTop: 20,
  },
  permissionButtonText: {
    ...typography.body,
    color: colors.surface,
    fontWeight: '600',
  },
});

export default QRScannerScreen;