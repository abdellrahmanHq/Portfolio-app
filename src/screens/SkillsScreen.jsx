import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { SKILL_GROUPS } from '../constants/portfolioData';

const SkillsScreen = () => {
  const getSkillBorder = (category) => {
    const cat = category.toLowerCase();
    if (cat.includes('languages')) return '#4fd8c4';
    if (cat.includes('full stack')) return '#52d68a';
    if (cat.includes('ai')) return '#9b8cf2';
    if (cat.includes('robotics')) return '#f2a641';
    return '#1c2636';
  };

  return (
    <ScrollView style={styles.screenWrapper} showsVerticalScrollIndicator={false}>
      <Text style={styles.screenHeading}>Skills</Text>
      
      <View style={styles.gridContainer}>
        {SKILL_GROUPS.map((group, index) => (
          <View key={index} style={[styles.skillCard, { borderLeftColor: getSkillBorder(group.category) }]}>
            <Text style={styles.skillCategory}>{group.category}</Text>
            <View style={styles.skillTags}>
              {group.skills.map((skill, idx) => (
                <View key={idx} style={styles.skillTag}>
                  <Text style={styles.skillTagText}>{skill}</Text>
                </View>
              ))}
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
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
  gridContainer: {
    paddingBottom: 40,
  },
  skillCard: {
    backgroundColor: '#0f1826',
    borderWidth: 1,
    borderColor: '#1c2636',
    borderLeftWidth: 3,
    borderRadius: 14,
    padding: 24,
    marginBottom: 18,
  },
  skillCategory: {
    fontFamily: 'monospace',
    fontWeight: '600',
    fontSize: 14,
    color: '#e9edf3',
    marginBottom: 16,
  },
  skillTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillTag: {
    backgroundColor: '#0d1420',
    borderWidth: 1,
    borderColor: '#16202f',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  skillTagText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#90a0b7',
  },
});

export default SkillsScreen;