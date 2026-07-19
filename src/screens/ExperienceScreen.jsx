import React from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, Linking } from 'react-native';
import { EXPERIENCE } from '../constants/portfolioData';

const ExperienceScreen = () => {
  return (
    <View style={styles.screenWrapper}>
      <Text style={styles.screenHeading}>Experience</Text>
      
      <View style={styles.containerInner}>
        <View style={styles.timelineLine} />
        
        <FlatList
          data={EXPERIENCE}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <View style={styles.timelineItem}>
              <View style={styles.timelineDot} />
              <View style={styles.timelineCard}>
                <Text style={styles.timelineDuration}>{item.duration}</Text>
                <Text style={styles.roleTitle}>{item.role}</Text>
                <Text style={styles.timelineCompany}>{item.company}</Text>
                
                {item.certLink && (
                  <TouchableOpacity 
                    style={styles.btnOutline} 
                    onPress={() => Linking.openURL(item.certLink)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.btnOutlineText}>{item.buttonText}</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          )}
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screenWrapper: {
    flex: 1,
    backgroundColor: '#070b12',
  },
  screenHeading: {
    fontSize: 24,
    fontWeight: '700',
    color: '#e9edf3',
    paddingTop: 24,
    marginBottom: 24,
  },
  containerInner: {
    flex: 1,
    position: 'relative',
    paddingLeft: 24,
  },
  timelineLine: {
    position: 'absolute',
    left: 4,
    top: 12,
    bottom: 40,
    width: 2,
    backgroundColor: '#1c2636',
  },
  scrollContainer: {
    paddingBottom: 40,
  },
  timelineItem: {
    position: 'relative',
    marginBottom: 16,
  },
  timelineDot: {
    position: 'absolute',
    left: -25,
    top: 22,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#070b12',
    borderWidth: 2,
    borderColor: '#4fd8c4',
  },
  timelineCard: {
    backgroundColor: '#0f1826',
    borderWidth: 1,
    borderColor: '#1c2636',
    borderRadius: 14,
    padding: 20,
  },
  timelineDuration: {
    fontFamily: 'monospace',
    color: '#566578',
    fontSize: 11,
    marginBottom: 6,
  },
  roleTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#e9edf3',
  },
  timelineCompany: {
    color: '#4fd8c4',
    fontSize: 13,
    fontWeight: '500',
    marginTop: 2,
    marginBottom: 12,
  },
  btnOutline: {
    fontFamily: 'monospace',
    borderWidth: 1,
    borderColor: '#1c2636',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 14,
    alignSelf: 'flex-start',
  },
  btnOutlineText: {
    fontFamily: 'monospace',
    color: '#90a0b7',
    fontSize: 11,
    fontWeight: '500',
  },
});

export default ExperienceScreen;