import React from 'react';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import Card from '../components/Card';
import { PROJECTS } from '../constants/portfolioData';

const ProjectsScreen = () => {
  return (
    <View style={styles.screenWrapper}>
      <Text style={styles.screenHeading}>Projects</Text>
      
      <FlatList
        data={PROJECTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card
            id={item.id}
            title={item.title}
            description={item.description}
            tag={item.tag}
            link={item.link}
          />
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
    marginBottom: 20,
    letterSpacing: -0.5,
  },
  scrollContainer: {
    paddingBottom: 40,
  },
});

export default ProjectsScreen;