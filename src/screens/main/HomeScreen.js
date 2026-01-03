import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { colors, typography } from '../../styles/theme';
import { parkingSpots } from '../../data/parkingSpots';

const { width, height } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCity, setSelectedCity] = useState('All Cities');

  const cities = [
    'All Cities', 'Addis Ababa', 'Mekelle', 'Bahir Dar', 'Dire Dawa', 'Hawassa'
  ];

  const filters = [
    { id: 'ev', label: 'EV Charging', icon: 'flash' },
    { id: 'covered', label: 'Covered', icon: 'umbrella' },
    { id: 'security', label: 'Security', icon: 'shield-checkmark' },
    { id: 'available', label: 'Available Only', icon: 'checkmark-circle' },
  ];

  useEffect(() => {
    // Set default location to Addis Ababa center
    setUserLocation({
      latitude: 9.0320,
      longitude: 38.7469,
      latitudeDelta: 0.0922,
      longitudeDelta: 0.0421,
    });
  }, []);

  const toggleFilter = (filterId) => {
    setSelectedFilters(prev =>
      prev.includes(filterId)
        ? prev.filter(id => id !== filterId)
        : [...prev, filterId]
    );
  };

  const filteredSpots = parkingSpots.filter(spot => {
    // City filter
    if (selectedCity !== 'All Cities' && !spot.address.includes(selectedCity)) {
      return false;
    }

    // Search filter
    if (searchQuery && !spot.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !spot.address.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }

    // Availability filter
    if (selectedFilters.includes('available') && spot.availability !== 'Available') {
      return false;
    }

    // Amenity filters
    if (selectedFilters.includes('ev') && !spot.amenities.includes('EV Charging')) {
      return false;
    }
    if (selectedFilters.includes('covered') && !spot.amenities.includes('Covered')) {
      return false;
    }
    if (selectedFilters.includes('security') && !spot.amenities.includes('Security')) {
      return false;
    }

    return true;
  });

  const availableSpots = filteredSpots.filter(spot => spot.availability === 'Available').length;

  const handleMarkerPress = (spot) => {
    navigation.navigate('ParkingDetails', { spot });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.welcomeSection}>
            <Text style={styles.greeting}>Welcome to BlueNile Parking! 🚗</Text>
            <Text style={styles.title}>Find Your Perfect Parking</Text>
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{availableSpots}</Text>
                <Text style={styles.statLabel}>Available Now</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{filteredSpots.length}</Text>
                <Text style={styles.statLabel}>Total Spots</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>5</Text>
                <Text style={styles.statLabel}>Cities</Text>
              </View>
            </View>
          </View>
          <TouchableOpacity
            style={styles.imageButton}
            onPress={() => navigation.navigate('ImageGallery')}
          >
            <Ionicons name="images" size={24} color={colors.primary} />
          </TouchableOpacity>
        </View>

        {/* City Selection */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.citySelector}
        >
          {cities.map(city => (
            <TouchableOpacity
              key={city}
              style={[
                styles.cityChip,
                selectedCity === city && styles.activeCityChip
              ]}
              onPress={() => setSelectedCity(city)}
            >
              <Text style={[
                styles.cityText,
                selectedCity === city && styles.activeCityText
              ]}>
                {city}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={colors.placeholder} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search locations..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <TouchableOpacity
            style={styles.qrButton}
            onPress={() => navigation.navigate('QRScanner')}
          >
            <Ionicons name="qr-code" size={20} color={colors.primary} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.filterToggle}
          onPress={() => setShowFilters(!showFilters)}
        >
          <Ionicons name="options" size={20} color={colors.primary} />
          <Text style={styles.filterToggleText}>Filters</Text>
          {selectedFilters.length > 0 && (
            <View style={styles.filterBadge}>
              <Text style={styles.filterBadgeText}>{selectedFilters.length}</Text>
            </View>
          )}
        </TouchableOpacity>

        {showFilters && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filtersContainer}
          >
            {filters.map(filter => (
              <TouchableOpacity
                key={filter.id}
                style={[
                  styles.filterChip,
                  selectedFilters.includes(filter.id) && styles.activeFilterChip
                ]}
                onPress={() => toggleFilter(filter.id)}
              >
                <Ionicons
                  name={filter.icon}
                  size={16}
                  color={selectedFilters.includes(filter.id) ? colors.surface : colors.primary}
                  style={styles.filterIcon}
                />
                <Text style={[
                  styles.filterText,
                  selectedFilters.includes(filter.id) && styles.activeFilterText
                ]}>
                  {filter.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}
      </View>

      <View style={styles.mapContainer}>
        <View style={styles.mapPlaceholder}>
          <Ionicons name="map" size={64} color={colors.placeholder} />
          <Text style={styles.mapPlaceholderText}>Interactive Map</Text>
          <Text style={styles.mapPlaceholderSubtext}>
            Map will show {filteredSpots.length} parking spots
          </Text>
        </View>

        <View style={styles.mapOverlay}>
          <View style={styles.overlayContent}>
            <Text style={styles.resultsText}>
              {filteredSpots.length} spots in {selectedCity}
            </Text>
            <Text style={styles.availableText}>
              {availableSpots} available now
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.bottomSheet}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.spotsScroll}
        >
          {filteredSpots.map(spot => (
            <TouchableOpacity
              key={spot.id}
              style={styles.spotCard}
              onPress={() => handleMarkerPress(spot)}
            >
              <View style={styles.spotHeader}>
                <Text style={styles.spotName}>{spot.name}</Text>
                <View style={[
                  styles.statusBadge,
                  spot.availability === 'Available' ? styles.availableBadge : styles.fullBadge
                ]}>
                  <Text style={styles.statusText}>{spot.availability}</Text>
                </View>
              </View>
              <Text style={styles.spotAddress}>{spot.address}</Text>
              <View style={styles.spotFooter}>
                <Text style={styles.spotPrice}>ETB {spot.pricePerHour}/hr</Text>
                <Text style={styles.spotSpots}>
                  {spot.availableSpots}/{spot.totalSpots} spots
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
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
    padding: 20,
    backgroundColor: colors.surface,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  welcomeSection: {
    flex: 1,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    backgroundColor: colors.background,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.placeholder,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: colors.placeholder,
    opacity: 0.3,
    marginHorizontal: 8,
  },
  citySelector: {
    marginBottom: 16,
  },
  cityChip: {
    backgroundColor: colors.background,
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginRight: 12,
    borderWidth: 2,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  activeCityChip: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    shadowColor: colors.primary,
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  cityText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.text,
  },
  activeCityText: {
    color: colors.surface,
    fontWeight: 'bold',
  },
  imageButton: {
    backgroundColor: colors.background,
    padding: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  greeting: {
    ...typography.body,
    color: colors.placeholder,
  },
  title: {
    ...typography.h2,
    marginBottom: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    ...typography.body,
  },
  qrButton: {
    padding: 4,
  },
  filterToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  filterToggleText: {
    ...typography.body,
    color: colors.primary,
    marginLeft: 8,
  },
  filterBadge: {
    backgroundColor: colors.accent,
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  filterBadgeText: {
    fontSize: 12,
    color: colors.surface,
    fontWeight: 'bold',
  },
  filtersContainer: {
    marginTop: 16,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 8,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  activeFilterChip: {
    backgroundColor: colors.primary,
  },
  filterIcon: {
    marginRight: 4,
  },
  filterText: {
    ...typography.caption,
    color: colors.primary,
  },
  activeFilterText: {
    color: colors.surface,
  },
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  mapPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  mapPlaceholderText: {
    ...typography.h3,
    marginTop: 16,
    marginBottom: 8,
  },
  mapPlaceholderSubtext: {
    ...typography.body,
    color: colors.placeholder,
    textAlign: 'center',
  },
  markerContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  availableMarker: {
    backgroundColor: colors.success,
  },
  fullMarker: {
    backgroundColor: colors.error,
  },
  mapOverlay: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: colors.surface,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  overlayContent: {
    alignItems: 'center',
  },
  resultsText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 2,
  },
  availableText: {
    fontSize: 12,
    color: colors.success,
    fontWeight: '500',
  },
  bottomSheet: {
    backgroundColor: colors.surface,
    paddingVertical: 16,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  spotsScroll: {
    paddingHorizontal: 20,
  },
  spotCard: {
    backgroundColor: colors.background,
    borderRadius: 16,
    padding: 18,
    marginRight: 16,
    width: width * 0.75,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  spotHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  spotName: {
    ...typography.h3,
    flex: 1,
  },
  statusBadge: {
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  availableBadge: {
    backgroundColor: colors.success,
  },
  fullBadge: {
    backgroundColor: colors.error,
  },
  statusText: {
    fontSize: 12,
    color: colors.surface,
    fontWeight: '600',
  },
  spotAddress: {
    ...typography.caption,
    color: colors.placeholder,
    marginBottom: 12,
  },
  spotFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  spotPrice: {
    ...typography.body,
    color: colors.accent,
    fontWeight: '600',
  },
  spotSpots: {
    ...typography.caption,
    color: colors.placeholder,
  },
});

export default HomeScreen;