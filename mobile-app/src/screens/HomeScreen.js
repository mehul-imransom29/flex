import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
  const features = [
    {
      id: 1,
      title: 'Browse Games',
      description: 'Explore different sports and activities',
      icon: 'football-outline',
      screen: 'Games',
    },
    {
      id: 2,
      title: 'Find Courts',
      description: 'Discover courts in your area',
      icon: 'business-outline',
      screen: 'Courts',
    },
    {
      id: 3,
      title: 'Book Slots',
      description: 'Reserve your playing time',
      icon: 'calendar-outline',
      screen: 'Bookings',
    },
    {
      id: 4,
      title: 'My Profile',
      description: 'Manage your account and bookings',
      icon: 'person-outline',
      screen: 'Profile',
    },
  ];

  const recentBookings = [
    {
      id: 1,
      game: 'Tennis',
      court: 'Court A',
      date: 'Today',
      time: '6:00 PM',
    },
    {
      id: 2,
      game: 'Badminton',
      court: 'Court B',
      date: 'Tomorrow',
      time: '7:00 AM',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.welcomeText}>Welcome back!</Text>
          <Text style={styles.userName}>Player</Text>
        </View>

        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.featuresGrid}>
            {features.map((feature) => (
              <TouchableOpacity
                key={feature.id}
                style={styles.featureCard}
                onPress={() => navigation.navigate(feature.screen)}
              >
                <View style={styles.iconContainer}>
                  <Ionicons name={feature.icon} size={32} color="#FF6B35" />
                </View>
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureDescription}>{feature.description}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.recentSection}>
          <Text style={styles.sectionTitle}>Recent Bookings</Text>
          {recentBookings.map((booking) => (
            <View key={booking.id} style={styles.bookingCard}>
              <View style={styles.bookingInfo}>
                <Text style={styles.bookingGame}>{booking.game}</Text>
                <Text style={styles.bookingDetails}>
                  {booking.court} • {booking.date} • {booking.time}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#666" />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#141414', // Netflix-style dark background
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 40,
  },
  welcomeText: {
    fontSize: 16,
    color: '#999',
  },
  userName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  featuresSection: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#fff',
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  featureCard: {
    width: '48%',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(76, 175, 80, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#fff',
  },
  featureDescription: {
    fontSize: 12,
    color: '#ccc',
    textAlign: 'center',
  },
  recentSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  bookingCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  bookingInfo: {
    flex: 1,
  },
  bookingGame: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  bookingDetails: {
    fontSize: 14,
    color: '#ccc',
    marginTop: 2,
  },
});
