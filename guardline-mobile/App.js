import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  SafeAreaView, 
  StatusBar,
  TouchableOpacity
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SOSButton from './src/components/SOSButton';

export default function App() {
  const [lang, setLang] = useState('en');
  const [profile, setProfile] = useState({
    name: 'Rajesh Kumar',
    bloodType: 'O-positive',
    allergies: 'Penicillin, Dust',
    contacts: ['+919876543210']
  });

  useEffect(() => {
    // Load emergency profile info from AsyncStorage
    const loadProfile = async () => {
      try {
        const savedProfile = await AsyncStorage.getItem('@guardline_profile');
        if (savedProfile !== null) {
          setProfile(JSON.parse(savedProfile));
        }
      } catch (e) {
        console.error('Failed to load profile from AsyncStorage.', e);
      }
    };
    loadProfile();
  }, []);

  const toggleLanguage = () => {
    setLang(prev => prev === 'en' ? 'hi' : 'en');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0e1014" />
      
      {/* Header with Language Selector */}
      <View style={styles.header}>
        <Text style={styles.logoText}>GUARDLINE</Text>
        <TouchableOpacity style={styles.langToggle} onPress={toggleLanguage}>
          <Text style={styles.langToggleText}>
            {lang === 'en' ? 'हिन्दी (HI)' : 'ENGLISH (EN)'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Main Home Screen Section */}
      <View style={styles.content}>
        <View style={styles.alertCard}>
          <Text style={styles.alertTitle}>
            {lang === 'hi' ? 'भारतीय मौसम विभाग (IMD) अलर्ट' : 'IMD WEATHER MONITOR'}
          </Text>
          <Text style={styles.alertStatus}>
            {lang === 'hi' ? 'कोई सक्रिय आपदा चेतावनी नहीं' : 'No active alerts in your 50km radius'}
          </Text>
        </View>

        <View style={styles.centerSection}>
          <SOSButton 
            lang={lang} 
            emergencyContacts={profile.contacts} 
            profileInfo={profile}
          />
          <Text style={styles.sosHint}>
            {lang === 'hi' 
              ? 'आपातकालीन सहायता के लिए लाल बटन को दबाकर रखें। 112 (ERSS भारत) सक्रिय होगा और पंजीकृत अभिभावकों को स्थान के साथ एसएमएस जाएगा।' 
              : 'Hold the red button in an emergency. It will open a call to 112 (ERSS India) and send a GPS message to your registered guardians.'}
          </Text>
        </View>
      </View>

      {/* Bottom Nav Simulation */}
      <View style={styles.navBar}>
        <TouchableOpacity style={[styles.navItem, styles.activeNavItem]}>
          <Text style={styles.activeNavItemText}>{lang === 'hi' ? 'मुख्य पृष्ठ' : 'Home'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navItemText}>{lang === 'hi' ? 'सुरक्षा' : 'Safety'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navItemText}>{lang === 'hi' ? 'प्रोफ़ाइल' : 'Profile'}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0e1014', // High-stress UI Dark Background
  },
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#20222a',
  },
  logoText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  langToggle: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#005b96',
    borderRadius: 6,
  },
  langToggleText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'space-between',
  },
  alertCard: {
    backgroundColor: '#1b202a',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#262f3f',
    marginTop: 10,
  },
  alertTitle: {
    color: '#00a8e8',
    fontWeight: 'bold',
    fontSize: 12,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  alertStatus: {
    color: '#a0a5b5',
    fontSize: 14,
    marginTop: 4,
  },
  centerSection: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 40,
  },
  sosHint: {
    color: '#8e929f',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 20,
    paddingHorizontal: 15,
  },
  navBar: {
    height: 60,
    flexDirection: 'row',
    backgroundColor: '#161922',
    borderTopWidth: 1,
    borderTopColor: '#20222a',
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeNavItem: {
    borderTopWidth: 2,
    borderTopColor: '#d32f2f',
  },
  navItemText: {
    color: '#8e929f',
    fontSize: 12,
    fontWeight: 'bold',
  },
  activeNavItemText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  }
});
