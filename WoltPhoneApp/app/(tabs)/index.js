import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Platform, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DiscoveryScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* --- CUSTOM HEADER BAR WITH STATUS BAR PADDING --- */}
      <View style={styles.headerContainer}>
        
        {/* Custom Location Pill */}
        <TouchableOpacity style={styles.locationPill}>
          <View style={styles.customLocationDotOuter}>
            <View style={styles.customLocationDotInner} />
          </View>
          <Text style={styles.locationText}>Choose your location</Text>
          <View style={styles.customChevron} />
        </TouchableOpacity>

        {/* Custom Shopping Bag Button */}
        <TouchableOpacity style={styles.bagButton}>
          <View style={styles.customBagHandle} />
          <View style={styles.customBagBody} />
        </TouchableOpacity>
        
      </View>

      {/* Screen Content */}
      <View style={styles.content}>
        <Text style={styles.placeholderText}>[ Central Content Area ]</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 12,
    // This dynamically adds padding on Android to push the content below the status bar icons
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 12 : 12,
    backgroundColor: '#ffffff',
  },
  locationPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f6f7',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 8,
  },
  locationText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
  },
  customLocationDotOuter: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: '#009de0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  customLocationDotInner: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#009de0',
  },
  customChevron: {
    width: 6,
    height: 6,
    borderBottomWidth: 2,
    borderRightWidth: 2,
    borderColor: '#2c3e50',
    transform: [{ rotate: '45deg' }],
    marginBottom: 3,
  },
  bagButton: {
    backgroundColor: '#f5f6f7',
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },
  customBagHandle: {
    width: 10,
    height: 8,
    borderWidth: 1.5,
    borderColor: '#2c3e50',
    borderBottomWidth: 0,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
    marginBottom: -2,
    zIndex: 1,
  },
  customBagBody: {
    width: 14,
    height: 12,
    borderWidth: 1.5,
    borderColor: '#2c3e50',
    borderRadius: 2,
    backgroundColor: '#f5f6f7',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#95a5a6',
  }
});