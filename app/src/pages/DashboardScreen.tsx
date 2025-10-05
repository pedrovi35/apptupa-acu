import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  Dimensions,
} from 'react-native';
import {Card, Title, Paragraph, ActivityIndicator} from 'react-native-paper';
import {LineChart, BarChart, PieChart} from 'react-native-chart-kit';
import {useAuth} from '../../context/AuthContext';
import {DashboardStats} from '../../types';

const screenWidth = Dimensions.get('window').width;

const DashboardScreen: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const {user} = useAuth();

  const loadStats = async () => {
    try {
      // Simular dados do dashboard
      const mockStats: DashboardStats = {
        totalPessoas: 150,
        totalServidores: 45,
        totalVisitas: 320,
        visitasPendentes: 12,
        visitasAprovadas: 280,
        visitasRejeitadas: 8,
        visitasConcluidas: 20,
      };
      
      setStats(mockStats);
    } catch (error) {
      console.error('Erro ao carregar estatísticas:', error);
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadStats();
  };

  const chartConfig = {
    backgroundColor: '#ffffff',
    backgroundGradientFrom: '#ffffff',
    backgroundGradientTo: '#ffffff',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(25, 118, 210, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: '#1976d2',
    },
  };

  const pieData = stats ? [
    {
      name: 'Aprovadas',
      population: stats.visitasAprovadas,
      color: '#4CAF50',
      legendFontColor: '#7F7F7F',
      legendFontSize: 12,
    },
    {
      name: 'Pendentes',
      population: stats.visitasPendentes,
      color: '#FF9800',
      legendFontColor: '#7F7F7F',
      legendFontSize: 12,
    },
    {
      name: 'Rejeitadas',
      population: stats.visitasRejeitadas,
      color: '#F44336',
      legendFontColor: '#7F7F7F',
      legendFontSize: 12,
    },
  ] : [];

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1976d2" />
        <Text style={styles.loadingText}>Carregando dashboard...</Text>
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
        <Text style={styles.welcomeText}>Bem-vindo, {user?.nome}!</Text>
        <Text style={styles.subtitleText}>Aqui está um resumo do sistema</Text>
      </View>

      {/* Cards de Estatísticas */}
      <View style={styles.statsContainer}>
        <Card style={styles.statCard}>
          <Card.Content>
            <Title style={styles.statNumber}>{stats?.totalPessoas}</Title>
            <Paragraph style={styles.statLabel}>Total de Pessoas</Paragraph>
          </Card.Content>
        </Card>

        <Card style={styles.statCard}>
          <Card.Content>
            <Title style={styles.statNumber}>{stats?.totalServidores}</Title>
            <Paragraph style={styles.statLabel}>Servidores</Paragraph>
          </Card.Content>
        </Card>

        <Card style={styles.statCard}>
          <Card.Content>
            <Title style={styles.statNumber}>{stats?.totalVisitas}</Title>
            <Paragraph style={styles.statLabel}>Total de Visitas</Paragraph>
          </Card.Content>
        </Card>

        <Card style={styles.statCard}>
          <Card.Content>
            <Title style={styles.statNumber}>{stats?.visitasPendentes}</Title>
            <Paragraph style={styles.statLabel}>Visitas Pendentes</Paragraph>
          </Card.Content>
        </Card>
      </View>

      {/* Gráfico de Visitas por Status */}
      {pieData.length > 0 && (
        <Card style={styles.chartCard}>
          <Card.Content>
            <Title style={styles.chartTitle}>Visitas por Status</Title>
            <PieChart
              data={pieData}
              width={screenWidth - 40}
              height={220}
              chartConfig={chartConfig}
              accessor="population"
              backgroundColor="transparent"
              paddingLeft="15"
              center={[10, 0]}
            />
          </Card.Content>
        </Card>
      )}

      {/* Gráfico de Visitas por Mês */}
      <Card style={styles.chartCard}>
        <Card.Content>
          <Title style={styles.chartTitle}>Visitas por Mês</Title>
          <BarChart
            data={{
              labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
              datasets: [
                {
                  data: [20, 45, 28, 80, 99, 43],
                },
              ],
            }}
            width={screenWidth - 40}
            height={220}
            chartConfig={chartConfig}
            style={styles.chart}
          />
        </Card.Content>
      </Card>

      {/* Ações Rápidas */}
      <Card style={styles.actionsCard}>
        <Card.Content>
          <Title style={styles.actionsTitle}>Ações Rápidas</Title>
          <View style={styles.actionsContainer}>
            <Card style={styles.actionCard}>
              <Card.Content style={styles.actionContent}>
                <Text style={styles.actionIcon}>📅</Text>
                <Text style={styles.actionText}>Nova Visita</Text>
              </Card.Content>
            </Card>
            <Card style={styles.actionCard}>
              <Card.Content style={styles.actionContent}>
                <Text style={styles.actionIcon}>👥</Text>
                <Text style={styles.actionText}>Cadastrar Pessoa</Text>
              </Card.Content>
            </Card>
            <Card style={styles.actionCard}>
              <Card.Content style={styles.actionContent}>
                <Text style={styles.actionIcon}>🔔</Text>
                <Text style={styles.actionText}>Notificações</Text>
              </Card.Content>
            </Card>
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
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    marginBottom: 10,
    elevation: 2,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1976d2',
    textAlign: 'center',
  },
  statLabel: {
    textAlign: 'center',
    color: '#666666',
  },
  chartCard: {
    margin: 10,
    elevation: 2,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 10,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  actionsCard: {
    margin: 10,
    elevation: 2,
  },
  actionsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 15,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: '30%',
    elevation: 1,
  },
  actionContent: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  actionIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  actionText: {
    fontSize: 12,
    textAlign: 'center',
    color: '#666666',
  },
});

export default DashboardScreen;
