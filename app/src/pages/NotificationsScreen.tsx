import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  ActivityIndicator,
  Chip,
  Avatar,
  FAB,
} from 'react-native-paper';
import {Notificacao, NOTIFICATION_TYPES, NOTIFICATION_PRIORITIES} from '../../types';
import {formatDateTime, getRelativeTime} from '../../utils/formatters';
import Toast from 'react-native-toast-message';

const NotificationsScreen: React.FC = () => {
  const [notificacoes, setNotificacoes] = useState<Notificacao[]>([]);
  const [filteredNotificacoes, setFilteredNotificacoes] = useState<Notificacao[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedPriority, setSelectedPriority] = useState<string | null>(null);

  const loadNotificacoes = async () => {
    try {
      // Simular dados de notificações
      const mockNotificacoes: Notificacao[] = [
        {
          id: '1',
          titulo: 'Nova visita agendada',
          mensagem: 'João Silva agendou uma visita para amanhã às 14:00',
          tipo: NOTIFICATION_TYPES.VISITA_AGENDADA,
          prioridade: NOTIFICATION_PRIORITIES.NORMAL,
          lida: false,
          userId: '1',
          createdAt: '2024-01-15T10:00:00Z',
          updatedAt: '2024-01-15T10:00:00Z',
        },
        {
          id: '2',
          titulo: 'Visita aprovada',
          mensagem: 'A visita de Maria Santos foi aprovada pelo supervisor',
          tipo: NOTIFICATION_TYPES.VISITA_APROVADA,
          prioridade: NOTIFICATION_PRIORITIES.ALTA,
          lida: false,
          userId: '1',
          createdAt: '2024-01-15T09:30:00Z',
          updatedAt: '2024-01-15T09:30:00Z',
        },
        {
          id: '3',
          titulo: 'Lembrete de visita',
          mensagem: 'Você tem uma visita agendada para hoje às 16:00',
          tipo: NOTIFICATION_TYPES.LEMBRETE_VISITA,
          prioridade: NOTIFICATION_PRIORITIES.ALTA,
          lida: true,
          userId: '1',
          createdAt: '2024-01-15T08:00:00Z',
          updatedAt: '2024-01-15T08:00:00Z',
        },
        {
          id: '4',
          titulo: 'Manutenção do sistema',
          mensagem: 'O sistema passará por manutenção no domingo das 02:00 às 06:00',
          tipo: NOTIFICATION_TYPES.MANUTENCAO,
          prioridade: NOTIFICATION_PRIORITIES.CRITICA,
          lida: true,
          userId: '1',
          createdAt: '2024-01-14T15:00:00Z',
          updatedAt: '2024-01-14T15:00:00Z',
        },
        {
          id: '5',
          titulo: 'Aniversário',
          mensagem: 'Hoje é aniversário de Pedro Oliveira!',
          tipo: NOTIFICATION_TYPES.ANIVERSARIO,
          prioridade: NOTIFICATION_PRIORITIES.BAIXA,
          lida: true,
          userId: '1',
          createdAt: '2024-01-14T12:00:00Z',
          updatedAt: '2024-01-14T12:00:00Z',
        },
      ];
      
      setNotificacoes(mockNotificacoes);
      setFilteredNotificacoes(mockNotificacoes);
    } catch (error) {
      console.error('Erro ao carregar notificações:', error);
      Toast.show({
        type: 'error',
        text1: 'Erro',
        text2: 'Erro ao carregar notificações',
      });
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadNotificacoes();
  }, []);

  useEffect(() => {
    filterNotificacoes();
  }, [selectedPriority, notificacoes]);

  const filterNotificacoes = () => {
    if (selectedPriority) {
      const filtered = notificacoes.filter(notificacao =>
        notificacao.prioridade === selectedPriority
      );
      setFilteredNotificacoes(filtered);
    } else {
      setFilteredNotificacoes(notificacoes);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadNotificacoes();
  };

  const markAsRead = (notificacaoId: string) => {
    setNotificacoes(prevNotificacoes =>
      prevNotificacoes.map(notificacao =>
        notificacao.id === notificacaoId ? {...notificacao, lida: true} : notificacao
      )
    );
    
    Toast.show({
      type: 'success',
      text1: 'Sucesso',
      text2: 'Notificação marcada como lida',
    });
  };

  const markAllAsRead = () => {
    setNotificacoes(prevNotificacoes =>
      prevNotificacoes.map(notificacao => ({...notificacao, lida: true}))
    );
    
    Toast.show({
      type: 'success',
      text1: 'Sucesso',
      text2: 'Todas as notificações foram marcadas como lidas',
    });
  };

  const getPriorityColor = (prioridade: string) => {
    switch (prioridade) {
      case NOTIFICATION_PRIORITIES.CRITICA:
        return '#F44336';
      case NOTIFICATION_PRIORITIES.ALTA:
        return '#FF9800';
      case NOTIFICATION_PRIORITIES.NORMAL:
        return '#2196F3';
      case NOTIFICATION_PRIORITIES.BAIXA:
        return '#4CAF50';
      default:
        return '#666666';
    }
  };

  const getPriorityLabel = (prioridade: string) => {
    switch (prioridade) {
      case NOTIFICATION_PRIORITIES.CRITICA:
        return 'Crítica';
      case NOTIFICATION_PRIORITIES.ALTA:
        return 'Alta';
      case NOTIFICATION_PRIORITIES.NORMAL:
        return 'Normal';
      case NOTIFICATION_PRIORITIES.BAIXA:
        return 'Baixa';
      default:
        return prioridade;
    }
  };

  const getTypeIcon = (tipo: string) => {
    switch (tipo) {
      case NOTIFICATION_TYPES.VISITA_AGENDADA:
        return '📅';
      case NOTIFICATION_TYPES.VISITA_APROVADA:
        return '✅';
      case NOTIFICATION_TYPES.VISITA_REJEITADA:
        return '❌';
      case NOTIFICATION_TYPES.VISITA_CANCELADA:
        return '🚫';
      case NOTIFICATION_TYPES.LEMBRETE_VISITA:
        return '⏰';
      case NOTIFICATION_TYPES.SISTEMA:
        return '⚙️';
      case NOTIFICATION_TYPES.MANUTENCAO:
        return '🔧';
      case NOTIFICATION_TYPES.ANIVERSARIO:
        return '🎂';
      case NOTIFICATION_TYPES.REUNIAO:
        return '👥';
      default:
        return '📢';
    }
  };

  const renderNotificacaoItem = ({item}: {item: Notificacao}) => (
    <Card style={[styles.notificacaoCard, !item.lida && styles.unreadCard]}>
      <Card.Content>
        <View style={styles.notificacaoHeader}>
          <View style={styles.notificacaoInfo}>
            <Text style={styles.notificacaoIcon}>{getTypeIcon(item.tipo)}</Text>
            <View style={styles.notificacaoContent}>
              <Title style={[styles.notificacaoTitulo, !item.lida && styles.unreadText]}>
                {item.titulo}
              </Title>
              <Paragraph style={styles.notificacaoMensagem}>
                {item.mensagem}
              </Paragraph>
            </View>
          </View>
          <Chip
            style={[styles.priorityChip, {backgroundColor: getPriorityColor(item.prioridade)}]}
            textStyle={styles.priorityText}>
            {getPriorityLabel(item.prioridade)}
          </Chip>
        </View>
        
        <View style={styles.notificacaoFooter}>
          <Text style={styles.notificacaoTime}>
            {getRelativeTime(item.createdAt)}
          </Text>
          {!item.lida && (
            <TouchableOpacity
              onPress={() => markAsRead(item.id)}
              style={styles.markReadButton}>
              <Text style={styles.markReadText}>Marcar como lida</Text>
            </TouchableOpacity>
          )}
        </View>
      </Card.Content>
    </Card>
  );

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1976d2" />
        <Text style={styles.loadingText}>Carregando notificações...</Text>
      </View>
    );
  }

  const unreadCount = notificacoes.filter(n => !n.lida).length;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Title style={styles.headerTitle}>Notificações</Title>
        <Text style={styles.headerSubtitle}>
          {unreadCount} não lida(s) de {notificacoes.length} total
        </Text>
      </View>

      <View style={styles.filtersContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <TouchableOpacity
            style={[styles.filterChip, selectedPriority === null && styles.activeFilterChip]}
            onPress={() => setSelectedPriority(null)}>
            <Text style={[styles.filterText, selectedPriority === null && styles.activeFilterText]}>
              Todas
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterChip, selectedPriority === NOTIFICATION_PRIORITIES.CRITICA && styles.activeFilterChip]}
            onPress={() => setSelectedPriority(NOTIFICATION_PRIORITIES.CRITICA)}>
            <Text style={[styles.filterText, selectedPriority === NOTIFICATION_PRIORITIES.CRITICA && styles.activeFilterText]}>
              Crítica
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterChip, selectedPriority === NOTIFICATION_PRIORITIES.ALTA && styles.activeFilterChip]}
            onPress={() => setSelectedPriority(NOTIFICATION_PRIORITIES.ALTA)}>
            <Text style={[styles.filterText, selectedPriority === NOTIFICATION_PRIORITIES.ALTA && styles.activeFilterText]}>
              Alta
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterChip, selectedPriority === NOTIFICATION_PRIORITIES.NORMAL && styles.activeFilterChip]}
            onPress={() => setSelectedPriority(NOTIFICATION_PRIORITIES.NORMAL)}>
            <Text style={[styles.filterText, selectedPriority === NOTIFICATION_PRIORITIES.NORMAL && styles.activeFilterText]}>
              Normal
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterChip, selectedPriority === NOTIFICATION_PRIORITIES.BAIXA && styles.activeFilterChip]}
            onPress={() => setSelectedPriority(NOTIFICATION_PRIORITIES.BAIXA)}>
            <Text style={[styles.filterText, selectedPriority === NOTIFICATION_PRIORITIES.BAIXA && styles.activeFilterText]}>
              Baixa
            </Text>
          </TouchableOpacity>
        </ScrollView>
        
        {unreadCount > 0 && (
          <TouchableOpacity
            onPress={markAllAsRead}
            style={styles.markAllReadButton}>
            <Text style={styles.markAllReadText}>Marcar todas como lidas</Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={filteredNotificacoes}
        renderItem={renderNotificacaoItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Nenhuma notificação encontrada</Text>
          </View>
        }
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
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
  },
  activeFilterChip: {
    backgroundColor: '#1976d2',
  },
  filterText: {
    fontSize: 14,
    color: '#666666',
  },
  activeFilterText: {
    color: '#ffffff',
  },
  markAllReadButton: {
    marginTop: 12,
    alignSelf: 'flex-end',
  },
  markAllReadText: {
    color: '#1976d2',
    fontSize: 14,
  },
  listContainer: {
    padding: 16,
  },
  notificacaoCard: {
    marginBottom: 16,
    elevation: 2,
  },
  unreadCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#1976d2',
  },
  notificacaoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  notificacaoInfo: {
    flexDirection: 'row',
    flex: 1,
  },
  notificacaoIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  notificacaoContent: {
    flex: 1,
  },
  notificacaoTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 4,
  },
  unreadText: {
    fontWeight: 'bold',
  },
  notificacaoMensagem: {
    fontSize: 14,
    color: '#666666',
  },
  priorityChip: {
    marginLeft: 8,
  },
  priorityText: {
    color: '#ffffff',
    fontSize: 10,
  },
  notificacaoFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  notificacaoTime: {
    fontSize: 12,
    color: '#999999',
  },
  markReadButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#1976d2',
    borderRadius: 16,
  },
  markReadText: {
    color: '#ffffff',
    fontSize: 12,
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
});

export default NotificationsScreen;
