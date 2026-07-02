import React, { useState, useRef } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  Linking, 
  Alert,
  Animated
} from 'react-native';
import * as Location from 'expo-location';
import * as SMS from 'expo-sms';
import * as Haptics from 'expo-haptics';

export default function SOSButton({ lang, emergencyContacts, profileInfo }) {
  const [isPressing, setIsPressing] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  const currentT = lang === 'hi' ? {
    sirenTitle: 'सक्रिय हो रहा है...',
    sendingSms: 'संरक्षकों को आपातकालीन एसएमएस भेजा जा रहा है...',
    dialing112: '112 डायल किया जा रहा है...',
    smsBody: 'आपातकालीन सहायता की आवश्यकता है! मेरा स्थान: ',
    permError: 'अनुमति अस्वीकृत',
    permDesc: 'आपातकालीन संदेश भेजने के लिए स्थान और एसएमएस अनुमति आवश्यक है।'
  } : {
    sirenTitle: 'Activating SOS...',
    sendingSms: 'Sending emergency SMS to guardians...',
    dialing112: 'Dialing 112...',
    smsBody: 'EMERGENCY! I need immediate help. My current location: ',
    permError: 'Permission Denied',
    permDesc: 'Location and SMS permissions are required to trigger emergency services.'
  };

  const handlePressIn = () => {
    setIsPressing(true);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);

    // Animating circular button shrink and progress bar fill
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 0.92,
        duration: 2000,
        useNativeDriver: true,
      }),
      Animated.timing(progressAnim, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: false,
      })
    ]).start(({ finished }) => {
      if (finished) {
        triggerSOS();
      }
    });
  };

  const handlePressOut = () => {
    setIsPressing(false);
    // Reset animations if released early
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
      }),
      Animated.timing(progressAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      })
    ]).start();
  };

  const triggerSOS = async () => {
    // Vibrate heavily on success
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);

    try {
      // 1. Get Location
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(currentT.permError, currentT.permDesc);
        return;
      }

      let location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High
      });
      
      const { latitude, longitude } = location.coords;
      const mapsLink = `https://maps.google.com/?q=${latitude},${longitude}`;
      const fullMessage = `${currentT.smsBody} ${mapsLink}. \n[Blood: ${profileInfo.bloodType}, Allergies: ${profileInfo.allergies}]`;

      // 2. Send SMS to guardians
      const isSmsAvailable = await SMS.isAvailableAsync();
      if (isSmsAvailable && emergencyContacts.length > 0) {
        await SMS.sendSMSAsync(
          emergencyContacts,
          fullMessage
        );
      }

      // 3. Initiate Dialer Route to Indian single emergency helpline 112
      const url = 'tel:112';
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert('Call Failed', 'Cannot open dialer automatically. Please call 112 manually.');
      }

    } catch (error) {
      console.error('Error during SOS action:', error);
      // Fallback: Still attempt calling 112 even if Location or SMS failed
      Linking.openURL('tel:112');
    } finally {
      handlePressOut();
    }
  };

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.progressBackground, {
        width: progressAnim.interpolate({
          inputRange: [0, 1],
          outputRange: ['0%', '100%']
        })
      }]} />

      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          style={styles.sosButton}
        >
          <Text style={styles.sosText}>
            {lang === 'hi' ? 'एसओएस' : 'SOS'}
          </Text>
          <Text style={styles.subText}>
            {isPressing ? currentT.sirenTitle : (lang === 'hi' ? 'दबाकर रखें (112)' : 'HOLD TO TRIGGER')}
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
    width: '100%',
  },
  sosButton: {
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: '#d32f2f',
    borderWidth: 6,
    borderColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: '#d32f2f',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
  },
  sosText: {
    color: '#ffffff',
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  subText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
    marginTop: 6,
    textAlign: 'center',
    opacity: 0.9,
  },
  progressBackground: {
    position: 'absolute',
    bottom: -15,
    height: 6,
    backgroundColor: '#d32f2f',
    borderRadius: 3,
  }
});
