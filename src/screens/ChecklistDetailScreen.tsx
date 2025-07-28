import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card } from '@rneui/themed';
import { useRoute } from '@react-navigation/native';

const ChecklistDetailScreen: React.FC = () => {
  const route = useRoute();
  const { checklistId } = route.params as { checklistId: string };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Card containerStyle={styles.card}>
          <Card.Title>Checklist Details</Card.Title>
          <Text style={styles.infoText}>Checklist ID: {checklistId}</Text>
          <Text style={styles.infoText}>
            This is a placeholder checklist detail screen.
          </Text>
          <Text style={styles.infoText}>
            Detailed checklist view will be implemented in future phases.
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

export default ChecklistDetailScreen;
