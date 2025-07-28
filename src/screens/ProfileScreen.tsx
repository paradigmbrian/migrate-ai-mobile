import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Avatar } from '@rneui/themed';

const ProfileScreen: React.FC = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Avatar size={80} rounded title="JD" containerStyle={styles.avatar} />
        <Text h3 style={styles.name}>
          John Doe
        </Text>
        <Text style={styles.email}>john.doe@example.com</Text>
      </View>

      <View style={styles.content}>
        <Card containerStyle={styles.card}>
          <Card.Title>Profile Information</Card.Title>
          <Text style={styles.infoText}>
            This is a placeholder profile screen.
          </Text>
          <Text style={styles.infoText}>
            User profile management will be implemented in future phases.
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
  header: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  avatar: {
    backgroundColor: '#2563EB',
    marginBottom: 16,
  },
  name: {
    marginBottom: 8,
  },
  email: {
    opacity: 0.7,
    fontSize: 16,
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

export default ProfileScreen;
