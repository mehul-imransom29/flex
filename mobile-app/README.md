# Game Court Booking Mobile App

A React Native mobile application for the Game Court Booking System.

## Features

- **User Authentication**: Login and registration screens
- **Game Browsing**: View available sports and games
- **Court Discovery**: Find and filter courts by location
- **Booking Management**: View upcoming and past bookings
- **User Profile**: Manage account settings and preferences

## Screens

### 1. Login Screen
- Email and password authentication
- Navigate to registration
- Clean, modern UI with validation

### 2. Registration Screen
- User registration with form validation
- Connects to backend API
- Password confirmation

### 3. Home Screen
- Welcome message and quick actions
- Recent bookings overview
- Navigation to all main features

### 4. Games Screen
- List of available sports/games
- Court count for each game
- Pull-to-refresh functionality

### 5. Courts Screen
- Search and filter courts
- Location-based filtering
- Real-time availability status
- Pricing and ratings

### 6. Bookings Screen
- Upcoming and past bookings
- Booking status tracking
- Cancel booking functionality
- Empty state handling

### 7. Profile Screen
- User information display
- Account settings menu
- Statistics overview
- Logout functionality

## Technical Stack

- **React Native** with Expo
- **React Navigation** for navigation
- **React Native Paper** for UI components
- **Axios** for API communication
- **Expo Vector Icons** for icons

## Getting Started

### Prerequisites
- Node.js installed
- Expo Go app on your mobile device (for testing)
- Backend API running (Spring Boot application)

### Installation

1. Navigate to the mobile app directory:
   ```bash
   cd mobile-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Scan the QR code with Expo Go app on your mobile device

### Configuration

The app connects to the backend API at `http://localhost:8080`. Make sure your Spring Boot application is running before testing the mobile app.

## API Integration

The mobile app is designed to integrate with these API endpoints:

- `POST /api/user-management/register-user` - User registration
- `GET /api/games` - Get available games
- `GET /api/courts` - Get available courts
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - Get user bookings

## UI Features

### Modern Design
- Clean, intuitive interface
- Consistent color scheme (Material Design)
- Smooth transitions and animations
- Responsive layouts

### User Experience
- Form validation and error handling
- Loading states and empty states
- Pull-to-refresh functionality
- Tab navigation for easy access

### Accessibility
- Semantic components
- Proper contrast ratios
- Screen reader support
- Touch-friendly targets

## Testing

You can test the app in multiple ways:

1. **Expo Go App**: Scan QR code with your mobile device
2. **Web Simulator**: Press 'w' in the terminal to open web version
3. **Device Simulator**: Press 'a' for Android or 'i' for iOS simulator

## Future Enhancements

- Real-time booking updates
- Push notifications
- Offline mode support
- Payment integration
- Social login options
- Advanced filtering options
- Maps integration for court locations

## Troubleshooting

### Common Issues

1. **Metro Bundler Issues**: Restart the development server
2. **API Connection**: Ensure backend is running on localhost:8080
3. **Navigation Issues**: Check screen imports and navigation structure
4. **Styling Issues**: Verify React Native StyleSheet syntax

### Debug Commands

- `r` - Reload the app
- `d` - Open debug menu
- `j` - Open debugger
- `m` - Toggle menu

## Contributing

Feel free to contribute to the mobile app by:
- Adding new features
- Improving UI/UX
- Fixing bugs
- Adding tests
- Updating documentation
