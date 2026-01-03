import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography } from '../../styles/theme';

const { width } = Dimensions.get('window');

const ParkingDetailsScreen = ({ navigation, route }) => {
  const { spot } = route.params;
  const [selectedDuration, setSelectedDuration] = useState('hourly');

  const durations = [
    { id: 'hourly', label: '1 Hour', price: spot.pricePerHour, hours: 1 },
    { id: '2hours', label: '2 Hours', price: spot.pricePerHour * 2, hours: 2 },
    { id: '4hours', label: '4 Hours', price: spot.pricePerHour * 4, hours: 4 },
    { id: 'daily', label: 'Full Day', price: spot.pricePerDay, hours: 24 },
  ];

  const selectedDurationData = durations.find(d => d.id === selectedDuration);

  const handleReserve = () => {
    navigation.navigate('Reservation', {
      spot,
      duration: selectedDurationData,
    });
  };

  const handleGetDirections = () => {
    // TODO: Implement navigation to maps app
    console.log('Get directions to:', spot.address);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Ionicons key={i} name="star" size={16} color={colors.accent} />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Ionicons key="half" name="star-half" size={16} color={colors.accent} />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Ionicons key={`empty-${i}`} name="star-outline" size={16} color={colors.placeholder} />
      );
    }

    return stars;
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color={colors.surface} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Parking Details</Text>
        </View>

        {/* Image */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: spot.images[0] }}
            style={styles.spotImage}
            resizeMode="cover"
          />
          <View style={[
            styles.statusOverlay,
            spot.availability === 'Available' ? styles.availableOverlay : styles.fullOverlay
          ]}>
            <Text style={styles.statusOverlayText}>{spot.availability}</Text>
          </View>
        </View>

        {/* Basic Info */}
        <View style={styles.infoSection}>
          <Text style={styles.spotName}>{spot.name}</Text>
          <View style={styles.ratingContainer}>
            <View style={styles.stars}>
              {renderStars(spot.rating)}
            </View>
            <Text style={styles.ratingText}>{spot.rating}</Text>
          </View>
          <View style={styles.addressContainer}>
            <Ionicons name="location" size={16} color={colors.placeholder} />
            <Text style={styles.address}>{spot.address}</Text>
          </View>
          <Text style={styles.description}>{spot.description}</Text>
        </View>

        {/* Availability Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Availability</Text>
          <View style={styles.availabilityContainer}>
            <View style={styles.availabilityItem}>
              <Text style={styles.availabilityNumber}>{spot.availableSpots}</Text>
              <Text style={styles.availabilityLabel}>Available</Text>
            </View>
            <View style={styles.availabilityDivider} />
            <View style={styles.availabilityItem}>
              <Text style={styles.availabilityNumber}>{spot.totalSpots}</Text>
              <Text style={styles.availabilityLabel}>Total Spots</Text>
            </View>
            <View style={styles.availabilityDivider} />
            <View style={styles.availabilityItem}>
              <Text style={styles.availabilityNumber}>{spot.operatingHours}</Text>
              <Text style={styles.availabilityLabel}>Hours</Text>
            </View>
          </View>
        </View>

        {/* Amenities */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Amenities</Text>
          <View style={styles.amenitiesContainer}>
            {spot.amenities.map((amenity, index) => (
              <View key={index} style={styles.amenityChip}>
                <Ionicons
                  name={getAmenityIcon(amenity)}
                  size={16}
                  color={colors.primary}
                  style={styles.amenityIcon}
                />
                <Text style={styles.amenityText}>{amenity}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Duration Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Duration</Text>
          <View style={styles.durationContainer}>
            {durations.map(duration => (
              <TouchableOpacity
                key={duration.id}
                style={[
                  styles.durationOption,
                  selectedDuration === duration.id && styles.selectedDuration
                ]}
                onPress={() => setSelectedDuration(duration.id)}
              >
                <Text style={[
                  styles.durationLabel,
                  selectedDuration === duration.id && styles.selectedDurationLabel
                ]}>
                  {duration.label}
                </Text>
                <Text style={[
                  styles.durationPrice,
                  selectedDuration === duration.id && styles.selectedDurationPrice
                ]}>
                  ETB {duration.price}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Actions */}
      <View style={styles.bottomActions}>
        <TouchableOpacity
          style={styles.directionsButton}
          onPress={handleGetDirections}
        >
          <Ionicons name="navigate" size={20} color={colors.primary} />
          <Text style={styles.directionsButtonText}>Directions</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[
            styles.reserveButton,
            spot.availability !== 'Available' && styles.disabledButton
          ]}
          onPress={handleReserve}
          disabled={spot.availability !== 'Available'}
        >
          <Text style={styles.reserveButtonText}>
            Reserve for ETB {selectedDurationData?.price}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const getAmenityIcon = (amenity) => {
  const iconMap = {
    'EV Charging': 'flash',
    'Covered': 'umbrella',
    'Security': 'shield-checkmark',
    'Valet Service': 'person',
    'Shuttle Service': 'bus',
    'Shopping Access': 'storefront',
    'Large Capacity': 'resize',
    'Event Parking': 'calendar',
    'Disabled Access': 'accessibility',
  };
  return iconMap[amenity] || 'checkmark-circle';
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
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
  imageContainer: {
    position: 'relative',
  },
  spotImage: {
    width: width,
    height: 200,
  },
  statusOverlay: {
    position: 'absolute',
    top: 16,
    right: 16,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  availableOverlay: {
    backgroundColor: colors.success,
  },
  fullOverlay: {
    backgroundColor: colors.error,
  },
  statusOverlayText: {
    color: colors.surface,
    fontWeight: '600',
    fontSize: 14,
  },
  infoSection: {
    padding: 20,
    backgroundColor: colors.surface,
  },
  spotName: {
    ...typography.h2,
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  stars: {
    flexDirection: 'row',
    marginRight: 8,
  },
  ratingText: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
  },
  addressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  address: {
    ...typography.body,
    color: colors.placeholder,
    marginLeft: 4,
  },
  description: {
    ...typography.body,
    color: colors.text,
    lineHeight: 22,
  },
  section: {
    backgroundColor: colors.surface,
    marginTop: 8,
    padding: 20,
  },
  sectionTitle: {
    ...typography.h3,
    marginBottom: 16,
  },
  availabilityContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  availabilityItem: {
    alignItems: 'center',
  },
  availabilityNumber: {
    ...typography.h2,
    color: colors.primary,
    marginBottom: 4,
  },
  availabilityLabel: {
    ...typography.caption,
    color: colors.placeholder,
  },
  availabilityDivider: {
    width: 1,
    height: 40,
    backgroundColor: colors.background,
  },
  amenitiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  amenityChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 8,
    marginBottom: 8,
  },
  amenityIcon: {
    marginRight: 6,
  },
  amenityText: {
    ...typography.caption,
    color: colors.text,
  },
  durationContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  durationOption: {
    backgroundColor: colors.background,
    borderRadius: 12,
    padding: 16,
    width: '48%',
    marginBottom: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedDuration: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  durationLabel: {
    ...typography.body,
    color: colors.text,
    marginBottom: 4,
  },
  selectedDurationLabel: {
    color: colors.surface,
  },
  durationPrice: {
    ...typography.h3,
    color: colors.accent,
  },
  selectedDurationPrice: {
    color: colors.surface,
  },
  bottomActions: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: colors.background,
  },
  directionsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 16,
    marginRight: 12,
  },
  directionsButtonText: {
    ...typography.body,
    color: colors.primary,
    marginLeft: 8,
    fontWeight: '600',
  },
  reserveButton: {
    flex: 1,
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
  disabledButton: {
    backgroundColor: colors.disabled,
    shadowOpacity: 0,
    elevation: 0,
  },
  reserveButtonText: {
    ...typography.body,
    color: colors.surface,
    fontWeight: '600',
  },
});

export default ParkingDetailsScreen;