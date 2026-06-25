import React from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Reusable components
import { LocationIcon, ChevronDown, ShoppingBag } from '../../components/Header';
import CustomButton from '../../components/CustomButton';

// Layout Styles
import { discoveryStyles as styles } from '../../styles/discovery.styles';

export default function DiscoveryScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      
      {/* TOP HEADER BAR */}
      <View style={styles.headerContainer}>
        <TouchableOpacity style={styles.locationPill}>
          <LocationIcon />
          <Text style={styles.locationText}>Choose your location</Text>
          <ChevronDown />
        </TouchableOpacity>

        <TouchableOpacity style={styles.bagButton}>
          <ShoppingBag />
        </TouchableOpacity>
      </View>

      {/* CENTRAL DISCOVERY LAYOUT */}
      <View style={styles.content}>
        <Text style={styles.mapGraphic}>🗺️</Text> 
        
        <Text style={styles.titleText}>Let us know where you are 😊</Text>
        <Text style={styles.subtitleText}>
          Share your delivery location or enter the address manually below to find the best places near you.
        </Text>

        {/* BOTTOM ACTION BUTTONS */}
        <View style={styles.buttonContainer}>
          <CustomButton 
            title="Share location" 
            onPress={() => console.log('Locating...')} 
            variant="primary"
          />
          <CustomButton 
            title="Enter address manually" 
            onPress={() => console.log('Address Input...')} 
            variant="secondary"
          />
        </View>
      </View>

    </SafeAreaView>
  );
}