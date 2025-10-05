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
  FAB,
  ActivityIndicator,
  Chip,
  Button,
} from 'react-native-paper';
import {Horario, DIAS_SEMANA} from '../../types';
import {formatTime} from '../../utils/formatters';
import Toast from 'react-native-toast-message';

const HorariosScreen: React.FC = () => {
  const [horarios, setHorarios] = useState<Horario[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadHorarios = async () => {
    try {
      // Simular dados de horários
      const mockHorarios: Horario[] = [
        {
          id: '1',
          diaSemana: DIAS_SEMANA.SEGUNDA,
          horaInicio: '08:00',
          horaFim: '17:00',
          ativo: true,
          createdAt: '2024-01-10T10:00:00Z',
          updatedAt: '2024-01-10T10:00:00Z',
        },
        {
          id: '2',
          diaSemana: DIAS_SEMANA.TERCA,
          horaInicio: '08:00',
          horaFim: '17:00',
          ativo: true,
          createdAt: '2024-01-10T10:00:00Z',
          updatedAt: '2024-01-10T10:00:00Z',
        },
        {
          id: '3',
          diaSemana: DIAS_SEMANA.QUARTA,
          horaInicio: '08:00',
          horaFim: '17:00',
          ativo: true,
          createdAt: '2024-01-10T10:00:00Z',
          updatedAt: '2024-01-10T10:00:00Z',
        },
        {
          id: '4',
          diaSemana: DIAS_SEMANA.QUINTA,
          horaInicio: '08:00',
          horaFim: '17:00',
          ativo: true,
          createdAt: '2024-01-10T10:00:00Z',
          updatedAt: '2024-01-10T10:00:00Z',
        },
        {
          id: '5',
          diaSemana: DIAS_SEMANA.SEXTA,
          horaInicio: '08:00',
          horaFim: '17:00',
          ativo: true,
          createdAt: '2024-01-10T10:00:00Z',
          updatedAt: '2024-01-10T10:00:00Z',
        },
        {
          id: '6',
          diaSemana: DIAS_SEMANA.SABADO,
          horaInicio: '08:00',
          horaFim: '12:00',
          ativo: false,
          createdAt: '2024-01-10T10:00:00Z',
          updatedAt: '2024-01-10T10:00:00Z',
        },
        {
          id: '7',
          diaSemana: DIAS_SEMANA.DOMINGO,
          horaInicio: '00:00',
          horaFim: '00:00',
          ativo: false,
          createdAt: '2024-01-10T10:00:00Z',
          updatedAt: '2024-01-10T10:00:00Z',
        },
      ];
      
      setHorarios(mockHorarios);
    } catch (error) {
      console.error('Erro ao carregar horários:', error);
      Toast.show({
        type: 'error',
        text1: 'Erro',
        text2: 'Erro ao carregar horários',
      });
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadHorarios();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadHorarios();
  };

  const getDiaLabel = (diaSemana: string) => {
    switch (diaSemana) {
      case DIAS_SEMANA.SEGUNDA:
        return 'Segunda-feira';
      case DIAS_SEMANA.TERCA:
        return 'Terça-feira';
      case DIAS_SEMANA.QUARTA:
        return 'Quarta-feira';
      case DIAS_SEMANA.QUINTA:
        return 'Quinta-feira';
      case DIAS_SEMANA.SEXTA:
        return 'Sexta-feira';
      case DIAS_SEMANA.SABADO:
        return 'Sábado';
      case DIAS_SEMANA.DOMINGO:
        return 'Domingo';
      default:
        return diaSemana;
    }
  };

  const toggleHorarioStatus = (horarioId: string) => {
    setHorarios(prevHorarios =>
      prevHorarios.map(horario =>
        horario.id === horarioId ? {...horario, ativo: !horario.ativo} : horario
      )
    );
    
    Toast.show({
      type: 'success',
      text1: 'Sucesso',
      text2: 'Status do horário atualizado',
    });
  };

  const renderHorarioItem = (horario: Horario) => (
    <Card key={horario.id} style={styles.horarioCard}>
      <Card.Content>
        <View style={styles.horarioHeader}>
          <Title style={styles.diaSemana}>{getDiaLabel(horario.diaSemana)}</Title>
          <Chip
            style={[
              styles.statusChip,
              {backgroundColor: horario.ativo ? '#4CAF50' : '#F44336'}
            ]}
            textStyle={styles.statusText}>
            {horario.ativo ? 'Ativo' : 'Inativo'}
          </Chip>
        </View>
        
        <View style={styles.horarioDetails}>
          <Paragraph style={styles.horarioInfo}>
            <Text style={styles.label}>Horário: </Text>
            {horario.ativo ? (
              `${formatTime(horario.horaInicio)} - ${formatTime(horario.horaFim)}`
            ) : (
              'Fechado'
            )}
          </Paragraph>
          
          <View style={styles.actionButtons}>
            <Button
              mode="contained"
              onPress={() => toggleHorarioStatus(horario.id)}
              style={[
                styles.actionButton,
                {
                  backgroundColor: horario.ativo ? '#F44336' : '#4CAF50'
                }
              ]}>
              {horario.ativo ? 'Desativar' : 'Ativar'}
            </Button>
          </View>
        </View>
      </Card.Content>
    </Card>
  );

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1976d2" />
        <Text style={styles.loadingText}>Carregando horários...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Title style={styles.headerTitle}>Horários de Funcionamento</Title>
        <Text style={styles.headerSubtitle}>
          Configure os horários de atendimento
        </Text>
      </View>

      <ScrollView
        style={styles.scrollContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        <View style={styles.horariosContainer}>
          {horarios.map(horario => renderHorarioItem(horario))}
        </View>
      </ScrollView>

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
  scrollContainer: {
    flex: 1,
  },
  horariosContainer: {
    padding: 16,
  },
  horarioCard: {
    marginBottom: 16,
    elevation: 2,
  },
  horarioHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  diaSemana: {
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
  horarioDetails: {
    marginTop: 8,
  },
  horarioInfo: {
    marginBottom: 12,
    fontSize: 14,
  },
  label: {
    fontWeight: 'bold',
    color: '#666666',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  actionButton: {
    marginLeft: 8,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#1976d2',
  },
});

export default HorariosScreen;
