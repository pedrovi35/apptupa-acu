import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  TextInput,
  Divider,
} from 'react-native-paper';
import Toast from 'react-native-toast-message';

const HelpScreen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [contactMessage, setContactMessage] = useState('');

  const handleSendMessage = () => {
    if (contactMessage.trim()) {
      Toast.show({
        type: 'success',
        text1: 'Sucesso',
        text2: 'Mensagem enviada com sucesso',
      });
      setContactMessage('');
    } else {
      Toast.show({
        type: 'error',
        text1: 'Erro',
        text2: 'Por favor, digite uma mensagem',
      });
    }
  };

  const handleCallSupport = () => {
    Linking.openURL('tel:+5511999999999');
  };

  const handleEmailSupport = () => {
    Linking.openURL('mailto:suporte@tupa.gov.br');
  };

  const handleOpenWebsite = () => {
    Linking.openURL('https://www.tupa.gov.br');
  };

  const faqItems = [
    {
      question: 'Como agendar uma visita?',
      answer: 'Para agendar uma visita, acesse a seção "Visitas" e clique no botão "+" para criar uma nova visita. Preencha todos os dados solicitados e aguarde a aprovação.',
    },
    {
      question: 'Como alterar minha senha?',
      answer: 'Acesse o menu "Perfil" e clique em "Alterar Senha". Digite sua senha atual e a nova senha desejada.',
    },
    {
      question: 'Como receber notificações?',
      answer: 'Vá em "Configurações" e ative a opção "Notificações". Certifique-se de que as notificações estão habilitadas no seu dispositivo.',
    },
    {
      question: 'Como visualizar o organograma?',
      answer: 'Acesse a seção "Organograma" para visualizar a estrutura organizacional da Prefeitura.',
    },
    {
      question: 'Como entrar em contato com o suporte?',
      answer: 'Você pode entrar em contato através do telefone (11) 99999-9999, email suporte@tupa.gov.br ou através do formulário de contato nesta tela.',
    },
  ];

  const renderFAQItem = (item: any, index: number) => (
    <Card key={index} style={styles.faqCard}>
      <Card.Content>
        <Title style={styles.faqQuestion}>{item.question}</Title>
        <Paragraph style={styles.faqAnswer}>{item.answer}</Paragraph>
      </Card.Content>
    </Card>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Title style={styles.headerTitle}>Ajuda</Title>
        <Text style={styles.headerSubtitle}>Encontre respostas para suas dúvidas</Text>
      </View>

      {/* Busca */}
      <Card style={styles.searchCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Buscar Ajuda</Title>
          <TextInput
            label="Digite sua dúvida..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            mode="outlined"
            style={styles.searchInput}
          />
          <Button
            mode="contained"
            onPress={() => {
              Toast.show({
                type: 'info',
                text1: 'Info',
                text2: 'Funcionalidade em desenvolvimento',
              });
            }}
            style={styles.searchButton}>
            Buscar
          </Button>
        </Card.Content>
      </Card>

      {/* FAQ */}
      <Card style={styles.faqCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Perguntas Frequentes</Title>
          {faqItems.map((item, index) => renderFAQItem(item, index))}
        </Card.Content>
      </Card>

      {/* Contato */}
      <Card style={styles.contactCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Entre em Contato</Title>
          
          <View style={styles.contactItem}>
            <Text style={styles.contactLabel}>Telefone:</Text>
            <TouchableOpacity onPress={handleCallSupport}>
              <Text style={styles.contactValue}>(11) 99999-9999</Text>
            </TouchableOpacity>
          </View>
          
          <Divider style={styles.divider} />
          
          <View style={styles.contactItem}>
            <Text style={styles.contactLabel}>Email:</Text>
            <TouchableOpacity onPress={handleEmailSupport}>
              <Text style={styles.contactValue}>suporte@tupa.gov.br</Text>
            </TouchableOpacity>
          </View>
          
          <Divider style={styles.divider} />
          
          <View style={styles.contactItem}>
            <Text style={styles.contactLabel}>Website:</Text>
            <TouchableOpacity onPress={handleOpenWebsite}>
              <Text style={styles.contactValue}>www.tupa.gov.br</Text>
            </TouchableOpacity>
          </View>
          
          <Divider style={styles.divider} />
          
          <View style={styles.contactItem}>
            <Text style={styles.contactLabel}>Horário de Atendimento:</Text>
            <Text style={styles.contactValue}>Segunda a Sexta, 8h às 17h</Text>
          </View>
        </Card.Content>
      </Card>

      {/* Formulário de Contato */}
      <Card style={styles.contactFormCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Envie sua Mensagem</Title>
          
          <TextInput
            label="Sua mensagem"
            value={contactMessage}
            onChangeText={setContactMessage}
            mode="outlined"
            multiline
            numberOfLines={4}
            style={styles.messageInput}
            placeholder="Descreva sua dúvida ou problema..."
          />
          
          <Button
            mode="contained"
            onPress={handleSendMessage}
            style={styles.sendButton}>
            Enviar Mensagem
          </Button>
        </Card.Content>
      </Card>

      {/* Informações do App */}
      <Card style={styles.infoCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Informações do Aplicativo</Title>
          
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Versão:</Text>
            <Text style={styles.infoValue}>1.0.0</Text>
          </View>
          
          <Divider style={styles.divider} />
          
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Última Atualização:</Text>
            <Text style={styles.infoValue}>15/01/2024</Text>
          </View>
          
          <Divider style={styles.divider} />
          
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Desenvolvido por:</Text>
            <Text style={styles.infoValue}>Prefeitura de Tupã</Text>
          </View>
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#1976d2',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#e3f2fd',
    marginTop: 4,
  },
  searchCard: {
    margin: 16,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 16,
  },
  searchInput: {
    backgroundColor: '#ffffff',
    marginBottom: 16,
  },
  searchButton: {
    marginTop: 8,
  },
  faqCard: {
    margin: 16,
    marginTop: 0,
    elevation: 2,
  },
  faqQuestion: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
  },
  faqAnswer: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
  },
  contactCard: {
    margin: 16,
    marginTop: 0,
    elevation: 2,
  },
  contactItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  contactLabel: {
    fontSize: 16,
    color: '#333333',
    fontWeight: '500',
  },
  contactValue: {
    fontSize: 16,
    color: '#1976d2',
    textDecorationLine: 'underline',
  },
  divider: {
    marginVertical: 8,
  },
  contactFormCard: {
    margin: 16,
    marginTop: 0,
    elevation: 2,
  },
  messageInput: {
    backgroundColor: '#ffffff',
    marginBottom: 16,
  },
  sendButton: {
    marginTop: 8,
  },
  infoCard: {
    margin: 16,
    marginTop: 0,
    elevation: 2,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  infoLabel: {
    fontSize: 16,
    color: '#333333',
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 16,
    color: '#666666',
  },
});

export default HelpScreen;
