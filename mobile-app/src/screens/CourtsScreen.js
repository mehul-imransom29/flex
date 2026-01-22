import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function CourtsScreen() {
  const [courts, setCourts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('All Locations');

  const locations = ['All Locations', 'Downtown', 'Uptown', 'Suburbs', 'City Center'];

  useEffect(() => {
    // Mock data for courts
    const mockCourts = [
      {
        id: 1,
        name: 'Tennis Court A',
        game: 'Tennis',
        location: 'Downtown',
        price: '$25/hour',
        rating: 4.5,
        available: true,
      },
      {
        id: 2,
        name: 'Badminton Court 1',
        game: 'Badminton',
        location: 'Uptown',
        price: '$15/hour',
        rating: 4.8,
        available: true,
      },
      {
        id: 3,
        name: 'Basketball Court',
        game: 'Basketball',
        location: 'Downtown',
        price: '$30/hour',
        rating: 4.2,
        available: false,
      },
      {
        id: 4,
        name: 'Football Field',
        game: 'Football',
        location: 'Suburbs',
        price: '$50/hour',
        rating: 4.7,
        available: true,
      },
      {
        id: 5,
        name: 'Table Tennis Table 1',
        game: 'Table Tennis',
        location: 'City Center',
        price: '$10/hour',
        rating: 4.6,
        available: true,
      },
    ];
    setCourts(mockCourts);
    setLoading(false);
  }, []);

  const filteredCourts = courts.filter(court => {
    const matchesSearch = court.name.toLowerCase().includes(searchText.toLowerCase()) ||
                         court.game.toLowerCase().includes(searchText.toLowerCase());
    const matchesLocation = selectedLocation === 'All Locations' || court.location === selectedLocation;
    return matchesSearch && matchesLocation;
  });

  const renderCourtItem = ({ item }) => (
    <TouchableOpacity style={styles.courtCard}>
      <View style={styles.courtHeader}>
        <View>
          <Text style={styles.courtName}>{item.name}</Text>
          <Text style={styles.courtGame}>{item.game}</Text>
        </View>
        <View style={[styles.availabilityBadge, { backgroundColor: item.available ? '#4CAF50' : '#F44336' }]}>
          <Text style={styles.availabilityText}>
            {item.available ? 'Available' : 'Occupied'}
          </Text>
        </View>
      </View>

      <View style={styles.courtDetails}>
        <View style={styles.detailItem}>
          <Ionicons name="location-outline" size={16} color="#666" />
          <Text style={styles.detailText}>{item.location}</Text>
        </View>
        <View style={styles.detailItem}>
          <Ionicons name="pricetag-outline" size={16} color="#666" />
          <Text style={styles.detailText}>{item.price}</Text>
        </View>
        <View style={styles.detailItem}>
          <Ionicons name="star-outline" size={16} color="#FFD700" />
          <Text style={styles.detailText}>{item.rating}</Text>
        </View>
      </View>

      <TouchableOpacity style={[styles.bookButton, !item.available && styles.bookButtonDisabled]}>
        <Text style={styles.bookButtonText}>
          {item.available ? 'Book Now' : 'Not Available'}
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2196F3" />
          <Text style={styles.loadingText}>Loading courts...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Find Courts</Text>
        <Text style={styles.subtitle}>Discover and book sports facilities</Text>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Ionicons name="search-outline" size={20} color="#666" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search courts or games..."
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>
      </View>

      <View style={styles.filterContainer}>
        <FlatList
          data={locations}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.filterChip,
                selectedLocation === item && styles.filterChipActive,
              ]}
              onPress={() => setSelectedLocation(item)}
            >
              <Text
                style={[
                  styles.filterChipText,
                  selectedLocation === item && styles.filterChipTextActive,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      <FlatList
        data={filteredCourts}
        renderItem={renderCourtItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  filterContainer: {
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  filterChip: {
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  filterChipActive: {
    backgroundColor: '#2196F3',
    borderColor: '#2196F3',
  },
  filterChipText: {
    fontSize: 14,
    color: '#666',
  },
  filterChipTextActive: {
    color: '#fff',
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  courtCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  courtHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  courtName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  courtGame: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  availabilityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  availabilityText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: 'bold',
  },
  courtDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 4,
  },
  bookButton: {
    backgroundColor: '#2196F3',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  bookButtonDisabled: {
    backgroundColor: '#ccc',
  },
  bookButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
