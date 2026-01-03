import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

export default function WelcomeScreen({ navigation }) {
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(50));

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

  const welcomeMessages = [
    'Welcome to BlueNile Parking! 🚗',
    'Find parking in Addis Ababa & Mekelle',
    'Easy booking, secure payments',
    'Your parking solution is here!',
  ];

  const [currentMessage, setCurrentMessage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % welcomeMessages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <View style={styles.logoContainer}>
          <View style={styles.logo}>
            <Ionicons name="car-sport" size={60} color="#1A4FA3" />
          </View>
          <Text style={styles.appName}>BlueNile Parking</Text>
          <Text style={styles.tagline}>Smart Parking Solutions</Text>
        </View>

        <View style={styles.messageContainer}>
          <Text style={styles.welcomeMessage}>
            {welcomeMessages[currentMessage]}
          </Text>
        </View>

        <View style={styles.featuresContainer}>
          <View style={styles.feature}>
            <Ionicons name="location" size={24} color="#1A4FA3" />
            <Text style={styles.featureText}>Find Nearby Parking</Text>
          </View>
          <View style={styles.feature}>
            <Ionicons name="time" size={24} color="#1A4FA3" />
            <Text style={styles.featureText}>Real-time Availability</Text>
          </View>
          <View style={styles.feature}>
            <Ionicons name="card" size={24} color="#1A4FA3" />
            <Text style={styles.featureText}>Secure Payments</Text>
          </View>
          <View style={styles.feature}>
            <Ionicons name="camera" size={24} color="#1A4FA3" />
            <Text style={styles.featureText}>Share Parking Images</Text>
          </View>
        </View>

        <View style={styles.locationInfo}>
          <Text style={styles.locationTitle}>Available in 5 Cities:</Text>
          <View style={styles.citiesGrid}>
            <View style={styles.city}>
              <Ionicons name="business" size={18} color="#FF6B35" />
              <Text style={styles.cityName}>Addis Ababa</Text>
            </View>
            <View style={styles.city}>
              <Ionicons name="business" size={18} color="#FF6B35" />
              <Text style={styles.cityName}>Mekelle</Text>
            </View>
            <View style={styles.city}>
              <Ionicons name="business" size={18} color="#FF6B35" />
              <Text style={styles.cityName}>Bahir Dar</Text>
            </View>
            <View style={styles.city}>
              <Ionicons name="business" size={18} color="#FF6B35" />
              <Text style={styles.cityName}>Dire Dawa</Text>
            </View>
            <View style={styles.city}>
              <Ionicons name="business" size={18} color="#FF6B35" />
              <Text style={styles.cityName}>Hawassa</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={styles.getStartedButton}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.buttonText}>Get Started</Text>
          <Ionicons name="arrow-forward" size={20} color="white" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.imageButton}
          onPress={() => navigation.navigate('ImageGallery')}
        >
          <Ionicons name="images" size={20} color="#1A4FA3" />
          <Text style={styles.imageButtonText}>View Parking Images</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#E8F2FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  appName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1A4FA3',
    marginBottom: 8,
  },
  tagline: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  messageContainer: {
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  welcomeMessage: {
    fontSize: 18,
    color: '#333',
    textAlign: 'center',
    fontWeight: '500',
  },
  featuresContainer: {
    width: '100%',
    marginBottom: 30,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: 'white',
    borderRadius: 8,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  featureText: {
    marginLeft: 12,
    fontSize: 16,
    color: '#333',
  },
  locationInfo: {
    alignItems: 'center',
    marginBottom: 30,
  },
  locationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  citiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    width: '100%',
  },
  city: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    margin: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  cityName: {
    marginLeft: 6,
    fontSize: 12,
    color: '#333',
    fontWeight: '500',
  },
  getStartedButton: {
    backgroundColor: '#1A4FA3',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 25,
    width: '80%',
    marginBottom: 16,
    shadowColor: '#1A4FA3',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 8,
  },
  imageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#1A4FA3',
    backgroundColor: 'white',
  },
  imageButtonText: {
    color: '#1A4FA3',
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 8,
  },
});