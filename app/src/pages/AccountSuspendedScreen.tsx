import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Card, Title, Paragraph, Button} from 'react-native-paper';

const AccountSuspendedScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>Conta Suspensa</Title>
          <Paragraph style={styles.description}>
            Sua conta foi suspensa. Entre em contato com o administrador para mais informações.
          </Paragraph>
          <Button
            mode="contained"
            onPress={() => {
              // Navegar para a tela de login
            }}
            style={styles.button}>
            Voltar ao Login
          </Button>
        </Card.Content>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 400,
    elevation: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    marginBottom: 24,
  },
  button: {
    marginTop: 16,
  },
});

export default AccountSuspendedScreen;
