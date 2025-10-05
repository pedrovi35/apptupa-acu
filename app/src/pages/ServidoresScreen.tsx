import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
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
  Chip,
} from 'react-native-paper';
import {useAuth} from '../../context/AuthContext';
import {Servidor, SITUACAO_SERVIDOR} from '../../types';
import {formatPhone, getInitials} from '../../utils/formatters';
import Toast from 'react-native-toast-message';

const ServidoresScreen: React.FC = () => {
  const [servidores, setServidores] = useState<Servidor[]>([]);
  const [filteredServidores, setFilteredServidores] = useState<Servidor[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const {user} = useAuth();

  const loadServidores = async () => {
    try {
      // Simular dados de servidores
      const mockServidores: Servidor[] = [
        {
          id: '1',
          nome: 'Maria Santos Silva',
          email: 'maria.santos@tupa.gov.br',
          telefone: '(11) 99999-9999',
          matricula: '12345',
          cargo: 'Analista Administrativo',
          departamento: 'Recursos Humanos',
          situacao: SITUACAO_SERVIDOR.ATIVO,
          createdAt: '2024-01-10T10:00:00Z',
          updatedAt: '2024-01-10T10:00:00Z',
        },
        {
          id: '2',
          nome: 'João Oliveira Costa',
          email: 'joao.oliveira@tupa.gov.br',
          telefone: '(11) 88888-8888',
          matricula: '12346',
          cargo: 'Técnico Administrativo',
          departamento: 'Financeiro',
          situacao: SITUACAO_SERVIDOR.ATIVO,
          createdAt: '2024-01-11T09:00:00Z',
          updatedAt: '2024-01-11T09:00:00Z',
        },
        {
          id: '3',
          nome: 'Ana Paula Mendes',
          email: 'ana.mendes@tupa.gov.br',
          telefone: '(11) 77777-7777',
          matricula: '12347',
          cargo: 'Assistente Administrativo',
          departamento: 'Protocolo',
          situacao: SITUACAO_SERVIDOR.FERIAS,
          createdAt: '2024-01-12T11:00:00Z',
          updatedAt: '2024-01-12T11:00:00Z',
        },
        {
          id: '4',
          nome: 'Pedro Ferreira Rodrigues',
          email: 'pedro.ferreira@tupa.gov.br',
          telefone: '(11) 66666-6666',
          matricula: '12348',
          cargo: 'Coordenador',
          departamento: 'Tecnologia da Informação',
          situacao: SITUACAO_SERVIDOR.LICENCA,
          createdAt: '2024-01-13T14:00:00Z',
          updatedAt: '2024-01-13T14:00:00Z',
        },
      ];
      
      setServidores(mockServidores);
      setFilteredServidores(mockServidores);
    } catch (error) {
      console.error('Erro ao carregar servidores:', error);
      Toast.show({
        type: 'error',
        text1: 'Erro',
        text2: 'Erro ao carregar servidores',
      });
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadServidores();
  }, []);

  useEffect(() => {
    filterServidores();
  }, [searchQuery, servidores]);

  const filterServidores = () => {
    if (searchQuery) {
      const filtered = servidores.filter(servidor =>
        servidor.nome.toLowerCase().includes(searchQuery.toLowerCase()) ||
        servidor.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        servidor.matricula.includes(searchQuery) ||
        servidor.cargo.toLowerCase().includes(searchQuery.toLowerCase()) ||
        servidor.departamento.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredServidores(filtered);
    } else {
      setFilteredServidores(servidores);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadServidores();
  };

  const getSituacaoColor = (situacao: string) => {
    switch (situacao) {
      case SITUACAO_SERVIDOR.ATIVO:
        return '#4CAF50';
      case SITUACAO_SERVIDOR.INATIVO:
        return '#F44336';
      case SITUACAO_SERVIDOR.LICENCA:
        return '#FF9800';
      case SITUACAO_SERVIDOR.FERIAS:
        return '#2196F3';
      default:
        return '#666666';
    }
  };

  const getSituacaoLabel = (situacao: string) => {
    switch (situacao) {
      case SITUACAO_SERVIDOR.ATIVO:
        return 'Ativo';
      case SITUACAO_SERVIDOR.INATIVO:
        return 'Inativo';
      case SITUACAO_SERVIDOR.LICENCA:
        return 'Licença';
      case SITUACAO_SERVIDOR.FERIAS:
        return 'Férias';
      default:
        return situacao;
    }
  };

  const renderServidorItem = ({item}: {item: Servidor}) => (
    <Card style={styles.servidorCard}>
      <Card.Content>
        <View style={styles.servidorHeader}>
          <Avatar.Text
            size={50}
            label={getInitials(item.nome)}
            style={styles.avatar}
          />
          <View style={styles.servidorInfo}>
            <Title style={styles.servidorNome}>{item.nome}</Title>
            <Paragraph style={styles.servidorEmail}>{item.email}</Paragraph>
          </View>
          <Chip
            style={[styles.situacaoChip, {backgroundColor: getSituacaoColor(item.situacao)}]}
            textStyle={styles.situacaoText}>
            {getSituacaoLabel(item.situacao)}
          </Chip>
        </View>
        
        <View style={styles.servidorDetails}>
          <Paragraph style={styles.detailItem}>
            <Text style={styles.label}>Matrícula: </Text>
            {item.matricula}
          </Paragraph>
          
          <Paragraph style={styles.detailItem}>
            <Text style={styles.label}>Cargo: </Text>
            {item.cargo}
          </Paragraph>
          
          <Paragraph style={styles.detailItem}>
            <Text style={styles.label}>Departamento: </Text>
            {item.departamento}
          </Paragraph>
          
          <Paragraph style={styles.detailItem}>
            <Text style={styles.label}>Telefone: </Text>
            {formatPhone(item.telefone)}
          </Paragraph>
        </View>
      </Card.Content>
    </Card>
  );

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1976d2" />
        <Text style={styles.loadingText}>Carregando servidores...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Title style={styles.headerTitle}>Servidores</Title>
        <Text style={styles.headerSubtitle}>
          {filteredServidores.length} servidor(es) encontrado(s)
        </Text>
      </View>

      <View style={styles.filtersContainer}>
        <Searchbar
          placeholder="Buscar servidores..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />
      </View>

      <FlatList
        data={filteredServidores}
        renderItem={renderServidorItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Nenhum servidor encontrado</Text>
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
  servidorCard: {
    marginBottom: 16,
    elevation: 2,
  },
  servidorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    backgroundColor: '#1976d2',
    marginRight: 12,
  },
  servidorInfo: {
    flex: 1,
  },
  servidorNome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 4,
  },
  servidorEmail: {
    fontSize: 14,
    color: '#666666',
  },
  situacaoChip: {
    marginLeft: 8,
  },
  situacaoText: {
    color: '#ffffff',
    fontSize: 12,
  },
  servidorDetails: {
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

export default ServidoresScreen;
