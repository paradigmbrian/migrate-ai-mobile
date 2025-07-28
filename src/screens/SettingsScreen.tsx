import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card } from '@rneui/themed';

const SettingsScreen: React.FC = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Card containerStyle={styles.card}>
          <Card.Title>Settings</Card.Title>
          <Text style={styles.infoText}>
            This is a placeholder settings screen.
          </Text>
          <Text style={styles.infoText}>
            App settings and preferences will be implemented in future phases.
          </Text>
        </Card>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  content: {
    padding: 20,
  },
  card: {
    borderRadius: 12,
    marginHorizontal: 0,
  },
  infoText: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 8,
  },
});

export default SettingsScreen;
