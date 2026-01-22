import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Image,
  LinearGradient,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080';

// Use the actual badminton images you added
const badmintonImages = [
  // Use your two images alternately across the grid
  require('../../assets/image_a6e6ae9d.png'),
  require('../../assets/image_c907e12a.png'),
];

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      // For demo purposes, we'll navigate to main app
      // In real app, you'd authenticate with your backend
      navigation.replace('Main');
    } catch (error) {
      Alert.alert('Login Failed', error.message);
    } finally {
      setLoading(false);
    }
  };

  const renderBackgroundGrid = () => {
    // Mobile optimization: reduce grid size on mobile
    const isMobile = true; // In real app, detect screen size
    const gridConfig = isMobile ? {
      rows: 3,
      tilesPerRow: [4, 5, 4], // 13 tiles total for mobile
    } : {
      rows: 6,
      tilesPerRow: [6, 8, 10, 7, 9, 5], // 45 tiles for desktop
    };

    return (
      <View style={styles.gridContainer}>
        {Array.from({ length: gridConfig.rows }, (_, rowIndex) => (
          <View key={rowIndex} style={styles.gridRow}>
            {Array.from({ length: gridConfig.tilesPerRow[rowIndex] }, (_, tileIndex) => {
              const globalIndex = gridConfig.tilesPerRow
                .slice(0, rowIndex)
                .reduce((a, b) => a + b, 0) + tileIndex;
              
              return (
                <View 
                  key={globalIndex} 
                  style={[
                    styles.gridTile,
                    {
                      // Netflix-style organic scaling
                      transform: [
                        { scale: 0.97 + (Math.random() * 0.06) }, // 0.97 - 1.03
                        // Disable rotation on mobile for performance
                        ...(isMobile ? [] : [{ rotate: (Math.random() * 2 - 1) + 'deg' }]),
                      ],
                    }
                  ]}
                >
                  <Image
                    source={badmintonImages[globalIndex % badmintonImages.length]}
                    style={styles.gridImage}
                    resizeMode="cover"
                  />
                </View>
              );
            })}
          </View>
        ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Background Grid */}
      <View style={styles.backgroundLayer}>
        {renderBackgroundGrid()}
      </View>
      
      {/* Netflix-style Multi-layer Overlays */}
      <View style={styles.globalOverlay} />
      <View style={styles.vignetteOverlay} />
      <View style={styles.centerFocusOverlay} />
      
      {/* Login UI - UNCHANGED */}
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loginContainer}>
          <View style={styles.loginCard}>
            <Text style={styles.title}>Flex App</Text>
            <Text style={styles.subtitle}>Book courts anytime, anywhere</Text>

            <View style={styles.formContainer}>
              <TextInput
                style={styles.input}
                placeholder="Email"
                placeholderTextColor="#999"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              
              <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor="#999"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />

              <TouchableOpacity
                style={[styles.signInButton, loading && styles.buttonDisabled]}
                onPress={handleLogin}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.signInButtonText}>Sign In</Text>
                )}
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.signUpButton}
                onPress={() => navigation.navigate('Register')}
              >
                <Text style={styles.signUpButtonText}>
                  New to Flex? <Text style={styles.signUpTextBold}>Sign up now</Text>
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  backgroundLayer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  gridContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 0,
  },
  gridTile: {
    width: 80,
    height: 80,
    margin: 0,
    overflow: 'hidden',
  },
  gridImage: {
    width: '100%',
    height: '100%',
    // Layer A — Netflix Image Treatment (React Native compatible)
    opacity: 0.4, // More visible for React Native
    backgroundColor: '#000',
    // Simplified filter for React Native compatibility
  },
  globalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    // Layer B — Exact Netflix Global Overlay
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  vignetteOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    // Simple vignette using borders (React Native compatible)
    backgroundColor: 'transparent',
    borderTopWidth: 100,
    borderBottomWidth: 100,
    borderLeftWidth: 80,
    borderRightWidth: 80,
    borderTopColor: 'rgba(0, 0, 0, 0.8)',
    borderBottomColor: 'rgba(0, 0, 0, 0.8)',
    borderLeftColor: 'rgba(0, 0, 0, 0.6)',
    borderRightColor: 'rgba(0, 0, 0, 0.6)',
  },
  centerFocusOverlay: {
    position: 'absolute',
    top: '20%',
    left: '15%',
    right: '15%',
    bottom: '20%',
    // Lighter center area - React Native compatible
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    borderRadius: 150,
  },
  safeArea: {
    flex: 1,
  },
  loginContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  loginCard: {
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    padding: 40,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    maxWidth: 400,
    width: '100%',
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FF6B35',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 30,
    opacity: 0.9,
  },
  formContainer: {
    width: '100%',
  },
  input: {
    backgroundColor: '#333',
    color: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderRadius: 8,
    fontSize: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#555',
  },
  signInButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonDisabled: {
    backgroundColor: '#666',
  },
  signInButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  signUpButton: {
    alignItems: 'center',
  },
  signUpButtonText: {
    color: '#999',
    fontSize: 14,
  },
  signUpTextBold: {
    color: '#FF6B35',
    fontWeight: 'bold',
  },
});
