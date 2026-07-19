import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Linking } from 'react-native';

const Card = ({ id, title, description, tag, link }) => {
  const getTagStyles = (tagType) => {
    switch (tagType?.toLowerCase()) {
      case 'ai':
        return { border: 'rgba(155, 140, 242, 0.4)', text: '#9b8cf2' };
      case 'robotics':
        return { border: 'rgba(242, 166, 65, 0.4)', text: '#f2a641' };
      case 'web':
        return { border: 'rgba(79, 216, 196, 0.4)', text: '#4fd8c4' };
      default:
        return { border: '#1c2636', text: '#90a0b7' };
    }
  };

  const theme = getTagStyles(tag);

  return (
    <View style={styles.projectCard}>
      <View style={styles.projectTop}>
        <Text style={styles.projectId}>{id}</Text>
        {tag && (
          <View style={[styles.projectTag, { borderColor: theme.border }]}>
            <Text style={[styles.tagText, { color: theme.text }]}>
              {tag}
            </Text>
          </View>
        )}
      </View>

      <Text style={styles.projectTitle}>{title}</Text>
      <Text style={styles.projectDesc}>{description}</Text>

      {link && (
        <TouchableOpacity 
          style={styles.projectLink}
          onPress={() => Linking.openURL(link)}
          activeOpacity={0.7}
        >
          <Text style={styles.linkText}>view_source() →</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  projectCard: {
    backgroundColor: '#0f1826',
    borderWidth: 1,
    borderColor: '#1c2636',
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
  },
  projectTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  projectId: {
    fontFamily: 'monospace',
    fontSize: 11,
    color: '#566578',
  },
  projectTag: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
    borderWidth: 1,
  },
  tagText: {
    fontFamily: 'monospace',
    fontSize: 10,
    fontWeight: '500',
  },
  projectTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#e9edf3',
    marginBottom: 10,
  },
  projectDesc: {
    color: '#90a0b7',
    fontSize: 14,
    lineHeight: 22,
  },
  projectLink: {
    marginTop: 20,
    alignSelf: 'flex-start',
  },
  linkText: {
    fontFamily: 'monospace',
    fontSize: 12,
    fontWeight: '500',
    color: '#4fd8c4',
  },
});

export default Card;