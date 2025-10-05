import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Card, Title, Paragraph, Button} from 'react-native-paper';

const UnauthorizedScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>Acesso Não Autorizado</Title>
          <Paragraph style={styles.description}>
            Você não tem permissão para acessar esta página. Entre em contato com o administrador se acredita que isso é um erro.
          </Paragraph>
          <Button
            mode="contained"
            onPress={() => {
              // Navegar para a tela inicial
            }}
            style={styles.button}>
            Voltar ao Início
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

export default UnauthorizedScreen;
