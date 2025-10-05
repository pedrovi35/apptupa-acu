import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  ActivityIndicator,
  Avatar,
  Chip,
} from 'react-native-paper';
import {useAuth} from '../../context/AuthContext';
import {Visita, VISIT_STATUS, VISIT_STATUS_LABELS} from '../../types';
import {formatDate, formatTime, getInitials} from '../../utils/formatters';
import Toast from 'react-native-toast-message';

const HomeScreen: React.FC = () => {
  const [recentVisitas, setRecentVisitas] = useState<Visita[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const {user} = useAuth();

  const loadRecentVisitas = async () => {
    try {
      // Simular dados de visitas recentes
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
      
      setRecentVisitas(mockVisitas);
    } catch (error) {
      console.error('Erro ao carregar visitas recentes:', error);
      Toast.show({
        type: 'error',
        text1: 'Erro',
        text2: 'Erro ao carregar visitas recentes',
      });
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadRecentVisitas();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadRecentVisitas();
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

  const renderVisitaItem = (visita: Visita) => (
    <Card key={visita.id} style={styles.visitaCard}>
      <Card.Content>
        <View style={styles.visitaHeader}>
          <Avatar.Text
            size={40}
            label={getInitials(visita.visitanteNome)}
            style={styles.avatar}
          />
          <View style={styles.visitaInfo}>
            <Title style={styles.visitanteNome}>{visita.visitanteNome}</Title>
            <Paragraph style={styles.servidorNome}>{visita.servidorNome}</Paragraph>
          </View>
          <Chip
            style={[styles.statusChip, {backgroundColor: getStatusColor(visita.status)}]}
            textStyle={styles.statusText}>
            {VISIT_STATUS_LABELS[visita.status as keyof typeof VISIT_STATUS_LABELS]}
          </Chip>
        </View>
        
        <Paragraph style={styles.visitaDetails}>
          <Text style={styles.label}>Data: </Text>
          {formatDate(visita.dataVisita)} às {formatTime(visita.horaVisita)}
        </Paragraph>
        
        <Paragraph style={styles.visitaDetails}>
          <Text style={styles.label}>Motivo: </Text>
          {visita.motivo}
        </Paragraph>
      </Card.Content>
    </Card>
  );

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1976d2" />
        <Text style={styles.loadingText}>Carregando...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }>
      <View style={styles.header}>
        <Title style={styles.welcomeText}>Bem-vindo, {user?.nome}!</Title>
        <Text style={styles.subtitleText}>Aqui está um resumo das suas atividades</Text>
      </View>

      {/* Cards de Ação Rápida */}
      <View style={styles.quickActionsContainer}>
        <TouchableOpacity
          style={styles.quickActionCard}
          onPress={() => {
            Toast.show({
              type: 'info',
              text1: 'Info',
              text2: 'Funcionalidade em desenvolvimento',
            });
          }}>
          <Text style={styles.quickActionIcon}>📅</Text>
          <Text style={styles.quickActionText}>Nova Visita</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.quickActionCard}
          onPress={() => {
            Toast.show({
              type: 'info',
              text1: 'Info',
              text2: 'Funcionalidade em desenvolvimento',
            });
          }}>
          <Text style={styles.quickActionIcon}>👥</Text>
          <Text style={styles.quickActionText}>Cadastrar Pessoa</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.quickActionCard}
          onPress={() => {
            Toast.show({
              type: 'info',
              text1: 'Info',
              text2: 'Funcionalidade em desenvolvimento',
            });
          }}>
          <Text style={styles.quickActionIcon}>🔔</Text>
          <Text style={styles.quickActionText}>Notificações</Text>
        </TouchableOpacity>
      </View>

      {/* Visitas Recentes */}
      <Card style={styles.recentVisitasCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Visitas Recentes</Title>
          
          {recentVisitas.length > 0 ? (
            recentVisitas.map(visita => renderVisitaItem(visita))
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Nenhuma visita recente</Text>
            </View>
          )}
        </Card.Content>
      </Card>

      {/* Estatísticas Rápidas */}
      <Card style={styles.statsCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Estatísticas</Title>
          
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>15</Text>
              <Text style={styles.statLabel}>Total de Visitas</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>8</Text>
              <Text style={styles.statLabel}>Aprovadas</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>3</Text>
              <Text style={styles.statLabel}>Pendentes</Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Informações do Sistema */}
      <Card style={styles.infoCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Informações do Sistema</Title>
          
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Versão:</Text>
            <Text style={styles.infoValue}>1.0.0</Text>
          </View>
          
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Última Atualização:</Text>
            <Text style={styles.infoValue}>15/01/2024</Text>
          </View>
          
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Status:</Text>
            <Text style={styles.infoValue}>Online</Text>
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
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  subtitleText: {
    fontSize: 16,
    color: '#e3f2fd',
  },
  quickActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 16,
    backgroundColor: '#ffffff',
  },
  quickActionCard: {
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    minWidth: 80,
  },
  quickActionIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  quickActionText: {
    fontSize: 12,
    textAlign: 'center',
    color: '#666666',
  },
  recentVisitasCard: {
    margin: 16,
    marginTop: 0,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 16,
  },
  visitaCard: {
    marginBottom: 12,
    elevation: 1,
  },
  visitaHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  avatar: {
    backgroundColor: '#1976d2',
    marginRight: 12,
  },
  visitaInfo: {
    flex: 1,
  },
  visitanteNome: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 2,
  },
  servidorNome: {
    fontSize: 14,
    color: '#666666',
  },
  statusChip: {
    marginLeft: 8,
  },
  statusText: {
    color: '#ffffff',
    fontSize: 10,
  },
  visitaDetails: {
    marginBottom: 4,
    fontSize: 14,
  },
  label: {
    fontWeight: 'bold',
    color: '#666666',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  emptyText: {
    fontSize: 16,
    color: '#666666',
  },
  statsCard: {
    margin: 16,
    marginTop: 0,
    elevation: 2,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1976d2',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666666',
    textAlign: 'center',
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

export default HomeScreen;
