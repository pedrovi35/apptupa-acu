import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  FlatList,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  FAB,
  Searchbar,
  ActivityIndicator,
  Avatar,
} from 'react-native-paper';
import {useAuth} from '../../context/AuthContext';
import {Pessoa} from '../../types';
import {formatPhone, formatCPF, getInitials} from '../../utils/formatters';
import Toast from 'react-native-toast-message';

const PessoasScreen: React.FC = () => {
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [filteredPessoas, setFilteredPessoas] = useState<Pessoa[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const {user} = useAuth();

  const loadPessoas = async () => {
    try {
      // Simular dados de pessoas
      const mockPessoas: Pessoa[] = [
        {
          id: '1',
          nome: 'João Silva Santos',
          email: 'joao.silva@email.com',
          telefone: '(11) 99999-9999',
          documento: '123.456.789-00',
          tipoDocumento: 'CPF',
          createdAt: '2024-01-10T10:00:00Z',
          updatedAt: '2024-01-10T10:00:00Z',
        },
        {
          id: '2',
          nome: 'Maria Oliveira Costa',
          email: 'maria.oliveira@email.com',
          telefone: '(11) 88888-8888',
          documento: '987.654.321-00',
          tipoDocumento: 'CPF',
          createdAt: '2024-01-11T09:00:00Z',
          updatedAt: '2024-01-11T09:00:00Z',
        },
        {
          id: '3',
          nome: 'Pedro Mendes Ferreira',
          email: 'pedro.mendes@email.com',
          telefone: '(11) 77777-7777',
          documento: '456.789.123-00',
          tipoDocumento: 'CPF',
          createdAt: '2024-01-12T11:00:00Z',
          updatedAt: '2024-01-12T11:00:00Z',
        },
        {
          id: '4',
          nome: 'Ana Paula Rodrigues',
          email: 'ana.paula@email.com',
          telefone: '(11) 66666-6666',
          documento: '789.123.456-00',
          tipoDocumento: 'CPF',
          createdAt: '2024-01-13T14:00:00Z',
          updatedAt: '2024-01-13T14:00:00Z',
        },
      ];
      
      setPessoas(mockPessoas);
      setFilteredPessoas(mockPessoas);
    } catch (error) {
      console.error('Erro ao carregar pessoas:', error);
      Toast.show({
        type: 'error',
        text1: 'Erro',
        text2: 'Erro ao carregar pessoas',
      });
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadPessoas();
  }, []);

  useEffect(() => {
    filterPessoas();
  }, [searchQuery, pessoas]);

  const filterPessoas = () => {
    if (searchQuery) {
      const filtered = pessoas.filter(pessoa =>
        pessoa.nome.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pessoa.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pessoa.documento.includes(searchQuery)
      );
      setFilteredPessoas(filtered);
    } else {
      setFilteredPessoas(pessoas);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadPessoas();
  };

  const renderPessoaItem = ({item}: {item: Pessoa}) => (
    <Card style={styles.pessoaCard}>
      <Card.Content>
        <View style={styles.pessoaHeader}>
          <Avatar.Text
            size={50}
            label={getInitials(item.nome)}
            style={styles.avatar}
          />
          <View style={styles.pessoaInfo}>
            <Title style={styles.pessoaNome}>{item.nome}</Title>
            <Paragraph style={styles.pessoaEmail}>{item.email}</Paragraph>
          </View>
        </View>
        
        <View style={styles.pessoaDetails}>
          <Paragraph style={styles.detailItem}>
            <Text style={styles.label}>Telefone: </Text>
            {formatPhone(item.telefone)}
          </Paragraph>
          
          <Paragraph style={styles.detailItem}>
            <Text style={styles.label}>Documento: </Text>
            {item.tipoDocumento === 'CPF' ? formatCPF(item.documento) : item.documento}
          </Paragraph>
        </View>
      </Card.Content>
    </Card>
  );

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1976d2" />
        <Text style={styles.loadingText}>Carregando pessoas...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Title style={styles.headerTitle}>Pessoas</Title>
        <Text style={styles.headerSubtitle}>
          {filteredPessoas.length} pessoa(s) encontrada(s)
        </Text>
      </View>

      <View style={styles.filtersContainer}>
        <Searchbar
          placeholder="Buscar pessoas..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />
      </View>

      <FlatList
        data={filteredPessoas}
        renderItem={renderPessoaItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Nenhuma pessoa encontrada</Text>
          </View>
        }
      />

      <FAB
        style={styles.fab}
        icon="plus"
        onPress={() => {
          Toast.show({
            type: 'info',
            text1: 'Info',
            text2: 'Funcionalidade em desenvolvimento',
          });
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666666',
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
  filtersContainer: {
    padding: 16,
    backgroundColor: '#ffffff',
  },
  searchbar: {
    marginBottom: 8,
  },
  listContainer: {
    padding: 16,
  },
  pessoaCard: {
    marginBottom: 16,
    elevation: 2,
  },
  pessoaHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    backgroundColor: '#1976d2',
    marginRight: 12,
  },
  pessoaInfo: {
    flex: 1,
  },
  pessoaNome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 4,
  },
  pessoaEmail: {
    fontSize: 14,
    color: '#666666',
  },
  pessoaDetails: {
    marginTop: 8,
  },
  detailItem: {
    marginBottom: 4,
    fontSize: 14,
  },
  label: {
    fontWeight: 'bold',
    color: '#666666',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
  },
  emptyText: {
    fontSize: 16,
    color: '#666666',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#1976d2',
  },
});

export default PessoasScreen;
