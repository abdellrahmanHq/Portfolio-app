import React from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, Linking } from 'react-native';
import { EDUCATION } from '../constants/portfolioData';

const EducationScreen = () => {
  return (
    <View style={styles.screenWrapper}>
      <Text style={styles.screenHeading}>Education</Text>
      
      <FlatList
        data={EDUCATION}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.educationCard}>
            <Text style={styles.educationSchool}>{item.school}</Text>
            <Text style={styles.degreeTitle}>{item.degree}</Text>
            <Text style={styles.educationDetail}>{item.detail}</Text>
            
            {item.certLink && (
              <TouchableOpacity 
                style={styles.btnOutline} 
                onPress={() => Linking.openURL(item.certLink)}
                activeOpacity={0.7}
              >
                <Text style={styles.btnOutlineText}>verify_degree()</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      />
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
  scrollContainer: {
    paddingBottom: 40,
  },
  educationCard: {
    backgroundColor: '#0f1826',
    borderWidth: 1,
    borderColor: '#1c2636',
    borderRadius: 16,
    padding: 26,
    marginBottom: 20,
  },
  educationSchool: {
    color: '#9b8cf2',
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 4,
  },
  degreeTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#e9edf3',
    lineHeight: 22,
    marginBottom: 4,
  },
  educationDetail: {
    color: '#566578',
    fontSize: 12,
    marginBottom: 16,
  },
  btnOutline: {
    fontFamily: 'monospace',
    borderWidth: 1,
    borderColor: '#1c2636',
    borderRadius: 8,
    paddingVertical: 9,
    paddingHorizontal: 16,
    alignSelf: 'flex-start',
  },
  btnOutlineText: {
    fontFamily: 'monospace',
    color: '#90a0b7',
    fontSize: 11,
    fontWeight: '500',
  },
});

export default EducationScreen;