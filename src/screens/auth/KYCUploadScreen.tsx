import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Title, Button } from 'react-native-paper';

export default function KYCUploadScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title>KYC Upload</Title>
          <Button onPress={() => navigation.navigate('ServiceSelection')}>
            Skip for now
          </Button>
        </Card.Content>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  card: { elevation: 4, borderRadius: 12 },
});
