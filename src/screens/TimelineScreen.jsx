import React from 'react';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import portfolioData from '../constants/portfolioData';

const TimelineScreen = () => {
  const timelineList = Array.isArray(portfolioData) 
    ? portfolioData.filter(item => item.date)
    : portfolioData?.timeline || [];

  const renderTimelineItem = ({ item, index }) => {
    const isLastItem = index === timelineList.length - 1;

    return (
      <View style={styles.timelineRow}>
        <View style={styles.trackColumn}>
          <View style={styles.timelineNode} />
          {!isLastItem && <View style={styles.verticalLineTrack} />}
        </View>

        <View style={styles.contentColumn}>
          <Text style={styles.dateStamp}>{item.date}</Text>
          <Text style={styles.milestoneTitle}>{item.title}</Text>
          {item.category && <Text style={styles.milestoneCategory}>{item.category}</Text>}
          <Text style={styles.milestoneDescription}>{item.description}</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.screenWrapper}>
      <Text style={styles.screenHeading}>Professional Journey & Milestones</Text>
      
      <FlatList
        data={timelineList}
        keyExtractor={(item, index) => item.id?.toString() || index.toString()}
        renderItem={renderTimelineItem}
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.fallbackWrapper}>
            <Text style={styles.fallbackText}>No timeline items discovered.</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screenWrapper: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  screenHeading: {
    fontSize: 22,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 24,
    letterSpacing: -0.5,
    paddingTop: 12,
  },
  scrollContainer: {
    paddingLeft: 4,
    paddingBottom: 40,
  },
  timelineRow: {
    flexDirection: 'row',
    minHeight: 110,
  },
  trackColumn: {
    alignItems: 'center',
    marginRight: 16,
    width: 16,
  },
  timelineNode: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#38BDF8',
    borderWidth: 2,
    borderColor: '#0F172A',
    zIndex: 2,
    marginTop: 6,
  },
  verticalLineTrack: {
    position: 'absolute',
    top: 16,
    bottom: 0,
    width: 2,
    backgroundColor: '#334155',
    zIndex: 1,
  },
  contentColumn: {
    flex: 1,
    paddingBottom: 28,
  },
  dateStamp: {
    fontSize: 12,
    fontWeight: '700',
    color: '#38BDF8',
    marginBottom: 4,
  },
  milestoneTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  milestoneCategory: {
    fontSize: 12,
    fontWeight: '600',
    color: '#94A3B8',
    marginTop: 2,
  },
  milestoneDescription: {
    fontSize: 14,
    color: '#CBD5E1',
    lineHeight: 22,
    marginTop: 6,
  },
  fallbackWrapper: {
    paddingVertical: 60,
    alignItems: 'center',
  },
  fallbackText: {
    fontSize: 14,
    color: '#64748B',
  },
});

export default TimelineScreen;