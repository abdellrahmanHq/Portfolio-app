import React from 'react';
import { StyleSheet, SafeAreaView, View } from 'react-native';
import Navbar from './Navbar';

const Layout = ({ children }) => {
  return (
    <SafeAreaView style={styles.container}>
      <Navbar />
      <View style={styles.content}>
        {children}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#070b12',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
});

export default Layout;