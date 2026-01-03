import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  StatusBar,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, typography } from '../../styles/theme';
import { parkingSpots } from '../../data/parkingSpots';
import FloatingActionButton from '../../components/FloatingActionButton';

const { width, height } = Dimensions.get('window');

const ModernHomeScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(30));

  const cities = [
    { name: 'All Cities', icon: 'globe', color: '#6366F1' },
    { name: 'Addis Ababa', icon: 'business', color: '#EF4444' },
    { name: 'Mekelle', icon: 'location', color: '#10B981' },
    { name: 'Bahir Dar', icon: 'water', color: '#3B82F6' },
    { name: 'Dire Dawa', icon: 'train', color: '#F59E0B' },
    { name: 'Hawassa', icon: 'leaf', color: '#8B5CF6' },
  ];

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const filteredSpots = parkingSpots.filter(spot => {
    if (selectedCity !== 'All Cities' && !spot.address.includes(selectedCity)) {
      return false;
    }
    if (searchQuery && !spot.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !spot.address.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  const availableSpots = filteredSpots.filter(spot => spot.availability === 'Available').length;
  const totalCapacity = filteredSpots.reduce((sum, spot) => sum + spot.totalSpots, 0);
  const availableCapacity = filteredSpots.reduce((sum, spot) => sum + spot.availableSpots, 0);

  const quickActions = [
    { id: 'scan', label: 'QR Scan', icon: 'qr-code', color: '#6366F1', screen: 'QRScanner' },
    { id: 'images', label: 'Gallery', icon: 'images', color: '#EC4899', screen: 'ImageGallery' },
    { id: 'bookings', label: 'My Bookings', icon: 'time', color: '#10B981', screen: 'Bookings' },
    { id: 'profile', label: 'Profile', icon: 'person', color: '#F59E0B', screen: 'Profile' },
  ];

  const handleSpotPress = (spot) => {
    navigation.navigate('ParkingDetails', { spot });
  };

  const handleQuickAction = (action) => {
    navigation.navigate(action.screen);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1A1A2E" />
      
      {/* Header with Gradient */}
      <View style={styles.headerContainer}>
        <LinearGradient
          colors={['#1A1A2E', '#16213E', '#0F3460']}
          style={styles.headerGradient}
        >
          <SafeAreaView style={styles.headerContent}>
            <Animated.View
              style={[
                styles.headerTop,
                {
                  opacity: fadeAnim,
                  transform: [{ translateY: slideAnim }],
                },
              ]}
            >
              <View style={styles.welcomeSection}>
                <Text style={styles.greeting}>Good Morning! 👋</Text>
                <Text style={styles.title}>Find Perfect Parking</Text>
              </View>
              <TouchableOpacity style={styles.notificationButton}>
                <Ionicons name="notifications" size={24} color="#FFFFFF" />
                <View style={styles.notificationBadge}>
                  <Text style={styles.badgeText}>3</Text>
                </View>
              </TouchableOpacity>
            </Animated.View>

            {/* Live Stats Cards */}
            <Animated.View
              style={[
                styles.statsContainer,
                {
                  opacity: fadeAnim,
                  transform: [{ translateY: slideAnim }],
                },
              ]}
            >
              <View style={styles.statCard}>
                <View style={styles.statIcon}>
                  <Ionicons name="checkmark-circle" size={24} color="#10B981" />
                </View>
                <Text style={styles.statNumber}>{availableSpots}</Text>
                <Text style={styles.statLabel}>Available</Text>
              </View>
              <View style={styles.statCard}>
                <View style={styles.statIcon}>
                  <Ionicons name="car-sport" size={24} color="#3B82F6" />
                </View>
                <Text style={styles.statNumber}>{availableCapacity}</Text>
                <Text style={styles.statLabel}>Spaces</Text>
              </View>
              <View style={styles.statCard}>
                <View style={styles.statIcon}>
                  <Ionicons name="location" size={24} color="#F59E0B" />
                </View>
                <Text style={styles.statNumber}>5</Text>
                <Text style={styles.statLabel}>Cities</Text>
              </View>
            </Animated.View>

            {/* Modern Search Bar */}
            <Animated.View
              style={[
                styles.searchContainer,
                {
                  opacity: fadeAnim,
                  transform: [{ translateY: slideAnim }],
                },
              ]}
            >
              <View style={styles.searchInputContainer}>
                <Ionicons name="search" size={20} color="#9CA3AF" style={styles.searchIcon} />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search parking spots..."
                  placeholderTextColor="#9CA3AF"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
                <TouchableOpacity style={styles.filterButton}>
                  <Ionicons name="options" size={20} color="#6366F1" />
                </TouchableOpacity>
              </View>
            </Animated.View>
          </SafeAreaView>
        </LinearGradient>
      </View>

      {/* Main Content */}
      <ScrollView style={styles.mainContent} showsVerticalScrollIndicator={false}>
        {/* City Selector */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Select City</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.citySelector}
          >
            {cities.map((city, index) => (
              <TouchableOpacity
                key={city.name}
                style={[
                  styles.cityCard,
                  selectedCity === city.name && styles.activeCityCard,
                  { backgroundColor: selectedCity === city.name ? city.color : '#FFFFFF' }
                ]}
                onPress={() => setSelectedCity(city.name)}
              >
                <View style={[
                  styles.cityIcon,
                  { backgroundColor: selectedCity === city.name ? 'rgba(255,255,255,0.2)' : city.color + '20' }
                ]}>
                  <Ionicons
                    name={city.icon}
                    size={20}
                    color={selectedCity === city.name ? '#FFFFFF' : city.color}
                  />
                </View>
                <Text style={[
                  styles.cityName,
                  { color: selectedCity === city.name ? '#FFFFFF' : '#1F2937' }
                ]}>
                  {city.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Quick Actions */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map(action => (
              <TouchableOpacity
                key={action.id}
                style={styles.quickActionCard}
                onPress={() => handleQuickAction(action)}
              >
                <View style={[styles.quickActionIcon, { backgroundColor: action.color + '20' }]}>
                  <Ionicons name={action.icon} size={24} color={action.color} />
                </View>
                <Text style={styles.quickActionLabel}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Parking Spots */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Parking Spots {selectedCity !== 'All Cities' && `in ${selectedCity}`}
            </Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.spotsContainer}
          >
            {filteredSpots.slice(0, 10).map(spot => (
              <TouchableOpacity
                key={spot.id}
                style={styles.modernSpotCard}
                onPress={() => handleSpotPress(spot)}
              >
                <View style={styles.spotCardHeader}>
                  <View style={[
                    styles.availabilityDot,
                    { backgroundColor: spot.availability === 'Available' ? '#10B981' : '#EF4444' }
                  ]} />
                  <Text style={styles.spotAvailability}>{spot.availability}</Text>
                </View>
                
                <Text style={styles.spotName} numberOfLines={2}>{spot.name}</Text>
                <Text style={styles.spotAddress} numberOfLines={1}>{spot.address}</Text>
                
                <View style={styles.spotStats}>
                  <View style={styles.spotStat}>
                    <Ionicons name="car" size={16} color="#6B7280" />
                    <Text style={styles.spotStatText}>{spot.availableSpots}/{spot.totalSpots}</Text>
                  </View>
                  <View style={styles.spotStat}>
                    <Ionicons name="time" size={16} color="#6B7280" />
                    <Text style={styles.spotStatText}>ETB {spot.pricePerHour}/hr</Text>
                  </View>
                </View>
                
                <View style={styles.spotRating}>
                  <Ionicons name="star" size={14} color="#F59E0B" />
                  <Text style={styles.ratingText}>{spot.rating}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Bottom Spacing */}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Floating Action Button */}
      <FloatingActionButton
        onPress={() => navigation.navigate('QRScanner')}
        icon="qr-code"
        color="#6366F1"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  headerContainer: {
    height: height * 0.45,
  },
  headerGradient: {
    flex: 1,
  },
  headerContent: {
    flex: 1,
    paddingHorizontal: 20,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginTop: 20,
    marginBottom: 30,
  },
  welcomeSection: {
    flex: 1,
  },
  greeting: {
    fontSize: 16,
    color: '#E5E7EB',
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  notificationButton: {
    position: 'relative',
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 12,
    borderRadius: 12,
  },
  notificationBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: '#EF4444',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  statCard: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
    backdropFilter: 'blur(10px)',
  },
  statIcon: {
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#E5E7EB',
  },
  searchContainer: {
    marginBottom: 20,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backdropFilter: 'blur(10px)',
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#FFFFFF',
  },
  filterButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: 8,
    borderRadius: 8,
  },
  mainContent: {
    flex: 1,
    marginTop: -50,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    backgroundColor: '#F9FAFB',
    paddingTop: 30,
  },
  sectionContainer: {
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  seeAllText: {
    fontSize: 14,
    color: '#6366F1',
    fontWeight: '600',
  },
  citySelector: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  cityCard: {
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    marginRight: 12,
    minWidth: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  activeCityCard: {
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  cityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  cityName: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    width: (width - 60) / 2,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  quickActionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  quickActionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  spotsContainer: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  modernSpotCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginRight: 16,
    width: width * 0.8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  spotCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  availabilityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  spotAvailability: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
  },
  spotName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  spotAddress: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 16,
  },
  spotStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  spotStat: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  spotStatText: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 4,
    fontWeight: '500',
  },
  spotRating: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
  },
  ratingText: {
    fontSize: 14,
    color: '#1F2937',
    marginLeft: 4,
    fontWeight: '600',
  },
});

export default ModernHomeScreen;