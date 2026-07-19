import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { Link, useLocation } from 'react-router-native';

const Navbar = () => {
  const location = useLocation();

  const getLinkStyle = (path) => {
    return location.pathname === path ? styles.navLinkActive : styles.clickableLink;
  };

  const getTextStyle = (path) => {
    return location.pathname === path ? styles.linkTextActive : styles.linkText;
  };

  return (
    <View style={styles.navbarContainer}>
      <Link to="/" underlayColor="transparent">
        <Text style={styles.brandLogo}>
          <Text style={styles.navPrompt}>abdellrahman</Text>
        </Text>
      </Link>
      <View style={styles.scrollWrapper}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.navLinksRow}>
          <Link to="/" underlayColor="transparent" style={getLinkStyle('/')}>
            <Text style={getTextStyle('/')}>Home</Text>
          </Link>
          <Link to="/projects" underlayColor="transparent" style={getLinkStyle('/projects')}>
            <Text style={getTextStyle('/projects')}>Projects</Text>
          </Link>
          <Link to="/experience" underlayColor="transparent" style={getLinkStyle('/experience')}>
            <Text style={getTextStyle('/experience')}>Experience</Text>
          </Link>
          <Link to="/skills" underlayColor="transparent" style={getLinkStyle('/skills')}>
            <Text style={getTextStyle('/skills')}>Skills</Text>
          </Link>
          <Link to="/education" underlayColor="transparent" style={getLinkStyle('/education')}>
            <Text style={getTextStyle('/education')}>Education</Text>
          </Link>
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  navbarContainer: {
    height: 65,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    backgroundColor: '#0f1826',
    borderBottomWidth: 1,
    borderBottomColor: '#1c2636',
  },
  brandLogo: {
    fontFamily: 'monospace',
    fontSize: 14,
    fontWeight: '500',
    color: '#e9edf3',
  },
  navPrompt: {
    color: '#4fd8c4',
  },

  scrollWrapper: {
    flex: 1,
    marginLeft: 8,
  },
  navLinksRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 16,
  },
  clickableLink: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginLeft: 2,
  },
  navLinkActive: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginLeft: 2,
    backgroundColor: 'rgba(79, 216, 196, 0.1)',
  },
  linkText: {
    fontFamily: 'monospace',
    fontSize: 12,
    color: '#90a0b7',
    fontWeight: '500',
  },
  linkTextActive: {
    fontFamily: 'monospace',
    fontSize: 12,
    color: '#4fd8c4',
    fontWeight: '500',
  },
});

export default Navbar;