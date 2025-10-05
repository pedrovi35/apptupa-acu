import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  FAB,
  Searchbar,
  Chip,
  ActivityIndicator,
} from 'react-native-paper';
import {useAuth} from '../../context/AuthContext';
import {Visita, VISIT_STATUS, VISIT_STATUS_LABELS} from '../../types';
import {formatDate, formatTime} from '../../utils/formatters';
import Toast from 'react-native-toast-message';

const VisitasScreen: React.FC = () => {
  const [visitas, setVisitas] = useState<Visita[]>([]);
  const [filteredVisitas, setFilteredVisitas] = useState<Visita[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const {user} = useAuth();

  const loadVisitas = async () => {
    try {
      // Simular dados de visitas
      const mockVisitas: Visita[] = [
        {
          id: '1',
          visitanteNome: 'João Silva',
          visitanteEmail: 'joao@email.com',
          visitanteTelefone: '(11) 99999-9999',
          visitanteDocumento: '123.456.789-00',
          servidorNome: 'Maria Santos',
          servidorId: '1',
          dataVisita: '2024-01-15',
          horaVisita: '14:00',
          motivo: 'Reunião de trabalho',
          status: VISIT_STATUS.PENDENTE,
          observacoes: '',
          createdAt: '2024-01-10T10:00:00Z',
          updatedAt: '2024-01-10T10:00:00Z',
        },
        {
          id: '2',
          visitanteNome: 'Ana Costa',
          visitanteEmail: 'ana@email.com',
          visitanteTelefone: '(11) 88888-8888',
          visitanteDocumento: '987.654.321-00',
          servidorNome: 'Pedro Oliveira',
          servidorId: '2',
          dataVisita: '2024-01-16',
          horaVisita: '09:30',
          motivo: 'Entrevista',
          status: VISIT_STATUS.APROVADA,
          observacoes: 'Aprovada pelo supervisor',
          createdAt: '2024-01-11T09:00:00Z',
          updatedAt: '2024-01-12T14:30:00Z',
        },
        {
          id: '3',
          visitanteNome: 'Carlos Mendes',
          visitanteEmail: 'carlos@email.com',
          visitanteTelefone: '(11) 77777-7777',
          visitanteDocumento: '456.789.123-00',
          servidorNome: 'Lucia Ferreira',
          servidorId: '3',
          dataVisita: '2024-01-17',
          horaVisita: '16:00',
          motivo: 'Entrega de documentos',
          status: VISIT_STATUS.CONCLUIDA,
          observacoes: 'Visita realizada com sucesso',
          createdAt: '2024-01-12T11:00:00Z',
          updatedAt: '2024-01-17T16:30:00Z',
        },
      ];
      
      setVisitas(mockVisitas);
      setFilteredVisitas(mockVisitas);
    } catch (error) {
      console.error('Erro ao carregar visitas:', error);
      Toast.show({
        type: 'error',
        text1: 'Erro',
        text2: 'Erro ao carregar visitas',
      });
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadVisitas();
  }, []);

  useEffect(() => {
    filterVisitas();
  }, [searchQuery, selectedStatus, visitas]);

  const filterVisitas = () => {
    let filtered = visitas;

    if (searchQuery) {
      filtered = filtered.filter(visita =>
        visita.visitanteNome.toLowerCase().includes(searchQuery.toLowerCase()) ||
        visita.servidorNome.toLowerCase().includes(searchQuery.toLowerCase()) ||
        visita.motivo.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedStatus) {
      filtered = filtered.filter(visita => visita.status === selectedStatus);
    }

    setFilteredVisitas(filtered);
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadVisitas();
  };

  const handleStatusChange = (visitaId: string, newStatus: string) => {
    setVisitas(prevVisitas =>
      prevVisitas.map(visita =>
        visita.id === visitaId ? {...visita, status: newStatus} : visita
      )
    );
    
    Toast.show({
      type: 'success',
      text1: 'Sucesso',
      text2: 'Status da visita atualizado',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case VISIT_STATUS.PENDENTE:
        return '#FF9800';
      case VISIT_STATUS.APROVADA:
        return '#4CAF50';
      case VISIT_STATUS.REJEITADA:
        return '#F44336';
      case VISIT_STATUS.CONCLUIDA:
        return '#2196F3';
      case VISIT_STATUS.CANCELADA:
        return '#9E9E9E';
      default:
        return '#666666';
    }
  };

  const renderVisitaItem = ({item}: {item: Visita}) => (
    <Card style={styles.visitaCard}>
      <Card.Content>
        <View style={styles.visitaHeader}>
          <Title style={styles.visitanteNome}>{item.visitanteNome}</Title>
          <Chip
            style={[styles.statusChip, {backgroundColor: getStatusColor(item.status)}]}
            textStyle={styles.statusText}>
            {VISIT_STATUS_LABELS[item.status as keyof typeof VISIT_STATUS_LABELS]}
          </Chip>
        </View>
        
        <Paragraph style={styles.visitaInfo}>
          <Text style={styles.label}>Servidor: </Text>
          {item.servidorNome}
        </Paragraph>
        
        <Paragraph style={styles.visitaInfo}>
          <Text style={styles.label}>Data: </Text>
          {formatDate(item.dataVisita)} às {formatTime(item.horaVisita)}
        </Paragraph>
        
        <Paragraph style={styles.visitaInfo}>
          <Text style={styles.label}>Motivo: </Text>
          {item.motivo}
        </Paragraph>
        
        {item.observacoes && (
          <Paragraph style={styles.visitaInfo}>
            <Text style={styles.label}>Observações: </Text>
            {item.observacoes}
          </Paragraph>
        )}

        {item.status === VISIT_STATUS.PENDENTE && user?.papel !== 'VISITANTE' && (
          <View style={styles.actionButtons}>
            <Button
              mode="contained"
              onPress={() => handleStatusChange(item.id, VISIT_STATUS.APROVADA)}
              style={[styles.actionButton, {backgroundColor: '#4CAF50'}]}>
              Aprovar
            </Button>
            <Button
              mode="contained"
              onPress={() => handleStatusChange(item.id, VISIT_STATUS.REJEITADA)}
              style={[styles.actionButton, {backgroundColor: '#F44336'}]}>
              Rejeitar
            </Button>
          </View>
        )}
      </Card.Content>
    </Card>
  );

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1976d2" />
        <Text style={styles.loadingText}>Carregando visitas...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Title style={styles.headerTitle}>Visitas</Title>
        <Text style={styles.headerSubtitle}>
          {filteredVisitas.length} visita(s) encontrada(s)
        </Text>
      </View>

      <View style={styles.filtersContainer}>
        <Searchbar
          placeholder="Buscar visitas..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsContainer}>
          <Chip
            selected={selectedStatus === null}
            onPress={() => setSelectedStatus(null)}
            style={styles.chip}>
            Todas
          </Chip>
          <Chip
            selected={selectedStatus === VISIT_STATUS.PENDENTE}
            onPress={() => setSelectedStatus(VISIT_STATUS.PENDENTE)}
            style={styles.chip}>
            Pendentes
          </Chip>
          <Chip
            selected={selectedStatus === VISIT_STATUS.APROVADA}
            onPress={() => setSelectedStatus(VISIT_STATUS.APROVADA)}
            style={styles.chip}>
            Aprovadas
          </Chip>
          <Chip
            selected={selectedStatus === VISIT_STATUS.CONCLUIDA}
            onPress={() => setSelectedStatus(VISIT_STATUS.CONCLUIDA)}
            style={styles.chip}>
            Concluídas
          </Chip>
        </ScrollView>
      </View>

      <FlatList
        data={filteredVisitas}
        renderItem={renderVisitaItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Nenhuma visita encontrada</Text>
          </View>
        }
      />

      {user?.papel !== 'VISITANTE' && (
        <FAB
          style={styles.fab}
          icon="plus"
          onPress={() => {
            // Navegar para tela de nova visita
            Toast.show({
              type: 'info',
              text1: 'Info',
              text2: 'Funcionalidade em desenvolvimento',
            });
          }}
        />
      )}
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
    marginBottom: 12,
  },
  chipsContainer: {
    marginBottom: 8,
  },
  chip: {
    marginRight: 8,
  },
  listContainer: {
    padding: 16,
  },
  visitaCard: {
    marginBottom: 16,
    elevation: 2,
  },
  visitaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  visitanteNome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    flex: 1,
  },
  statusChip: {
    marginLeft: 8,
  },
  statusText: {
    color: '#ffffff',
    fontSize: 12,
  },
  visitaInfo: {
    marginBottom: 4,
    fontSize: 14,
  },
  label: {
    fontWeight: 'bold',
    color: '#666666',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12,
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 4,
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

export default VisitasScreen;
