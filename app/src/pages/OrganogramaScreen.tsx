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
import {OrganogramaItem} from '../../types';
import {getInitials} from '../../utils/formatters';
import Toast from 'react-native-toast-message';

const OrganogramaScreen: React.FC = () => {
  const [organograma, setOrganograma] = useState<OrganogramaItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadOrganograma = async () => {
    try {
      // Simular dados do organograma
      const mockOrganograma: OrganogramaItem[] = [
        {
          id: '1',
          nome: 'Prefeito Municipal',
          cargo: 'Prefeito',
          departamento: 'Gabinete do Prefeito',
          nivel: 1,
          filhos: [
            {
              id: '2',
              nome: 'Secretário de Administração',
              cargo: 'Secretário',
              departamento: 'Secretaria de Administração',
              nivel: 2,
              filhos: [
                {
                  id: '3',
                  nome: 'Diretor de RH',
                  cargo: 'Diretor',
                  departamento: 'Recursos Humanos',
                  nivel: 3,
                },
                {
                  id: '4',
                  nome: 'Diretor Financeiro',
                  cargo: 'Diretor',
                  departamento: 'Financeiro',
                  nivel: 3,
                },
              ],
            },
            {
              id: '5',
              nome: 'Secretário de Tecnologia',
              cargo: 'Secretário',
              departamento: 'Secretaria de Tecnologia',
              nivel: 2,
              filhos: [
                {
                  id: '6',
                  nome: 'Coordenador de TI',
                  cargo: 'Coordenador',
                  departamento: 'Tecnologia da Informação',
                  nivel: 3,
                },
              ],
            },
          ],
        },
      ];
      
      setOrganograma(mockOrganograma);
    } catch (error) {
      console.error('Erro ao carregar organograma:', error);
      Toast.show({
        type: 'error',
        text1: 'Erro',
        text2: 'Erro ao carregar organograma',
      });
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadOrganograma();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadOrganograma();
  };

  const getNivelColor = (nivel: number) => {
    switch (nivel) {
      case 1:
        return '#1976d2';
      case 2:
        return '#388e3c';
      case 3:
        return '#f57c00';
      case 4:
        return '#7b1fa2';
      default:
        return '#666666';
    }
  };

  const getNivelLabel = (nivel: number) => {
    switch (nivel) {
      case 1:
        return 'Nível 1';
      case 2:
        return 'Nível 2';
      case 3:
        return 'Nível 3';
      case 4:
        return 'Nível 4';
      default:
        return `Nível ${nivel}`;
    }
  };

  const renderOrganogramaItem = (item: OrganogramaItem, level: number = 0) => {
    const marginLeft = level * 20;
    
    return (
      <View key={item.id} style={[styles.itemContainer, {marginLeft}]}>
        <Card style={[styles.itemCard, {borderLeftColor: getNivelColor(item.nivel)}]}>
          <Card.Content>
            <View style={styles.itemHeader}>
              <Avatar.Text
                size={40}
                label={getInitials(item.nome)}
                style={[styles.avatar, {backgroundColor: getNivelColor(item.nivel)}]}
              />
              <View style={styles.itemInfo}>
                <Title style={styles.itemNome}>{item.nome}</Title>
                <Paragraph style={styles.itemCargo}>{item.cargo}</Paragraph>
                <Paragraph style={styles.itemDepartamento}>{item.departamento}</Paragraph>
              </View>
              <Chip
                style={[styles.nivelChip, {backgroundColor: getNivelColor(item.nivel)}]}
                textStyle={styles.nivelText}>
                {getNivelLabel(item.nivel)}
              </Chip>
            </View>
          </Card.Content>
        </Card>
        
        {item.filhos && item.filhos.map(filho => renderOrganogramaItem(filho, level + 1))}
      </View>
    );
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1976d2" />
        <Text style={styles.loadingText}>Carregando organograma...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Title style={styles.headerTitle}>Organograma</Title>
        <Text style={styles.headerSubtitle}>
          Estrutura organizacional da Prefeitura
        </Text>
      </View>

      <ScrollView
        style={styles.scrollContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        <View style={styles.organogramaContainer}>
          {organograma.map(item => renderOrganogramaItem(item))}
        </View>
      </ScrollView>

      {/* Legenda */}
      <Card style={styles.legendaCard}>
        <Card.Content>
          <Title style={styles.legendaTitle}>Legenda</Title>
          <View style={styles.legendaContainer}>
            <View style={styles.legendaItem}>
              <View style={[styles.legendaColor, {backgroundColor: '#1976d2'}]} />
              <Text style={styles.legendaText}>Nível 1</Text>
            </View>
            <View style={styles.legendaItem}>
              <View style={[styles.legendaColor, {backgroundColor: '#388e3c'}]} />
              <Text style={styles.legendaText}>Nível 2</Text>
            </View>
            <View style={styles.legendaItem}>
              <View style={[styles.legendaColor, {backgroundColor: '#f57c00'}]} />
              <Text style={styles.legendaText}>Nível 3</Text>
            </View>
            <View style={styles.legendaItem}>
              <View style={[styles.legendaColor, {backgroundColor: '#7b1fa2'}]} />
              <Text style={styles.legendaText}>Nível 4</Text>
            </View>
          </View>
        </Card.Content>
      </Card>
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
  organogramaContainer: {
    padding: 16,
  },
  itemContainer: {
    marginBottom: 12,
  },
  itemCard: {
    elevation: 2,
    borderLeftWidth: 4,
  },
  itemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    marginRight: 12,
  },
  itemInfo: {
    flex: 1,
  },
  itemNome: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 2,
  },
  itemCargo: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 2,
  },
  itemDepartamento: {
    fontSize: 12,
    color: '#999999',
  },
  nivelChip: {
    marginLeft: 8,
  },
  nivelText: {
    color: '#ffffff',
    fontSize: 10,
  },
  legendaCard: {
    margin: 16,
    elevation: 2,
  },
  legendaTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 12,
  },
  legendaContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
  legendaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  legendaColor: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 8,
  },
  legendaText: {
    fontSize: 12,
    color: '#666666',
  },
});

export default OrganogramaScreen;
