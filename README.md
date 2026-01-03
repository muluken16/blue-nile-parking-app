# BlueNile Parking - React Native App

**Find. Park. Go.**

A comprehensive parking management app for Ethiopia, built with React Native and Expo.

## Features

### 🚗 Core Functionality
- **Interactive Map**: View available parking spots in real-time
- **Smart Search**: Find parking by location with filters
- **QR Code Booking**: Quick booking via QR code scanning
- **Multiple Payment Options**: Mobile money, cards, and digital wallets
- **Booking Management**: Track active and historical bookings

### 🎨 Design & UX
- **Brand Colors**: Blue (#1A4FA3) and Gold (#E5A800)
- **Clean Interface**: Minimal, user-friendly design
- **Consistent Navigation**: Bottom tabs with intuitive flow
- **Accessibility**: Large touch targets and good contrast

### 📱 Screens Included
1. **Splash Screen** - Brand introduction with logo and tagline
2. **Authentication** - Login, Register, and Password Reset
3. **Home/Map** - Interactive map with parking spots and filters
4. **Parking Details** - Comprehensive spot information and booking
5. **Reservation** - Payment processing and booking confirmation
6. **QR Scanner** - Camera-based QR code scanning
7. **My Bookings** - Active and historical booking management
8. **Profile** - User settings and preferences

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator (for iOS development)
- Android Studio/Emulator (for Android development)

### Getting Started

1. **Clone and Install**
   ```bash
   git clone <repository-url>
   cd bluenile-parking
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   # or
   expo start
   ```

3. **Run on Device/Simulator**
   ```bash
   # iOS
   npm run ios
   
   # Android
   npm run android
   
   # Web
   npm run web
   ```

## Project Structure

```
src/
├── screens/
│   ├── auth/                 # Authentication screens
│   │   ├── LoginScreen.js
│   │   ├── RegisterScreen.js
│   │   └── ForgotPasswordScreen.js
│   ├── main/                 # Main app screens
│   │   ├── HomeScreen.js
│   │   ├── ParkingDetailsScreen.js
│   │   ├── ReservationScreen.js
│   │   ├── QRScannerScreen.js
│   │   ├── BookingsScreen.js
│   │   └── ProfileScreen.js
│   └── SplashScreen.js
├── navigation/               # Navigation configuration
│   ├── AuthNavigator.js
│   └── MainNavigator.js
├── styles/                   # Theme and styling
│   └── theme.js
└── data/                     # Static data and mock data
    └── parkingSpots.js
```

## Key Dependencies

- **React Navigation**: Screen navigation and routing
- **React Native Maps**: Interactive map functionality
- **Expo Location**: GPS and location services
- **Expo Camera/Barcode Scanner**: QR code scanning
- **React Native Paper**: UI components and theming
- **Vector Icons**: Consistent iconography

## Configuration

### Permissions
The app requires the following permissions:
- **Location**: To find nearby parking spots
- **Camera**: To scan QR codes for quick booking

### Environment Setup
1. Update `app.json` with your app-specific configuration
2. Configure map API keys if using Google Maps
3. Set up payment gateway integration (future enhancement)

## Data Structure

### Parking Spots
```javascript
{
  id: string,
  name: string,
  address: string,
  coordinates: { latitude, longitude },
  availability: 'Available' | 'Full',
  totalSpots: number,
  availableSpots: number,
  pricePerHour: number,
  pricePerDay: number,
  amenities: string[],
  rating: number,
  images: string[],
  operatingHours: string
}
```

### User Bookings
```javascript
{
  id: string,
  spotId: string,
  spotName: string,
  startTime: string,
  endTime: string,
  duration: number,
  totalCost: number,
  status: 'Active' | 'Completed' | 'Expired',
  qrCode: string,
  paymentMethod: string
}
```

## Customization

### Brand Colors
Update colors in `src/styles/theme.js`:
```javascript
export const colors = {
  primary: '#1A4FA3',    // Blue
  accent: '#E5A800',     // Gold
  text: '#2A2A2A',       // Dark Gray
  background: '#F5F7FA', // Light Gray
  surface: '#FFFFFF'     // White
};
```

### Adding New Screens
1. Create screen component in appropriate folder
2. Add to navigation stack
3. Update routing in navigator files

## Future Enhancements

### Phase 2 Features
- **Real-time Updates**: Live parking availability
- **Push Notifications**: Booking reminders and alerts
- **Rating System**: User reviews for parking spots
- **Admin Dashboard**: Operator management interface

### Phase 3 Features
- **AI Recommendations**: Smart parking suggestions
- **Peer-to-Peer**: Private parking space sharing
- **EV Integration**: Electric vehicle charging spots
- **Analytics**: Usage patterns and insights

## Development Guidelines

### Code Style
- Use functional components with hooks
- Follow React Native best practices
- Maintain consistent naming conventions
- Add comments for complex logic

### Testing
- Test on both iOS and Android
- Verify camera and location permissions
- Test offline scenarios
- Validate payment flows

### Performance
- Optimize map rendering for large datasets
- Implement lazy loading for images
- Use FlatList for large lists
- Minimize re-renders with useMemo/useCallback

## Support

For technical support or questions:
- Email: support@bluenileparking.com
- Documentation: [Link to docs]
- Issues: [GitHub Issues]

## License

Copyright © 2024 BlueNile Parking. All rights reserved.

---

**Built with ❤️ for Ethiopian parking solutions**