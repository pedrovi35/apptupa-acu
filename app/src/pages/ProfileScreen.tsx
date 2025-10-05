import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  Avatar,
  TextInput,
  Switch,
  Divider,
} from 'react-native-paper';
import {useAuth} from '../../context/AuthContext';
import {getInitials} from '../../utils/formatters';
import {ROLES} from '../../utils/constants';
import Toast from 'react-native-toast-message';

const ProfileScreen: React.FC = () => {
  const {user, logout} = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);

  const handleLogout = () => {
    Alert.alert(
      'Confirmar Logout',
      'Tem certeza que deseja sair da sua conta?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Sair',
          style: 'destructive',
          onPress: () => {
            logout();
            Toast.show({
              type: 'success',
              text1: 'Sucesso',
              text2: 'Logout realizado com sucesso',
            });
          },
        },
      ]
    );
  };

  const handleSaveProfile = () => {
    // Aqui você implementaria a lógica de salvamento do perfil
    setIsEditing(false);
    Toast.show({
      type: 'success',
      text1: 'Sucesso',
      text2: 'Perfil atualizado com sucesso',
    });
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case ROLES.ADMIN:
        return 'Administrador';
      case ROLES.RECEPCIONISTA:
        return 'Recepcionista';
      case ROLES.SERVIDOR:
        return 'Servidor';
      case ROLES.VISITANTE:
        return 'Visitante';
      default:
        return 'Usuário';
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Title style={styles.headerTitle}>Perfil</Title>
        <Text style={styles.headerSubtitle}>Gerencie suas informações pessoais</Text>
      </View>

      {/* Informações do Usuário */}
      <Card style={styles.profileCard}>
        <Card.Content>
          <View style={styles.profileHeader}>
            <Avatar.Text
              size={80}
              label={getInitials(user?.nome || 'U')}
              style={styles.avatar}
            />
            <View style={styles.profileInfo}>
              <Title style={styles.userName}>{user?.nome}</Title>
              <Paragraph style={styles.userRole}>{getRoleLabel(user?.papel || '')}</Paragraph>
              <Paragraph style={styles.userEmail}>{user?.email}</Paragraph>
            </View>
          </View>
          
          <Button
            mode="outlined"
            onPress={() => setIsEditing(!isEditing)}
            style={styles.editButton}>
            {isEditing ? 'Cancelar' : 'Editar Perfil'}
          </Button>
        </Card.Content>
      </Card>

      {/* Informações Detalhadas */}
      <Card style={styles.detailsCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Informações Pessoais</Title>
          
          <View style={styles.inputContainer}>
            <TextInput
              label="Nome Completo"
              value={user?.nome || ''}
              mode="outlined"
              editable={isEditing}
              style={styles.input}
            />
          </View>
          
          <View style={styles.inputContainer}>
            <TextInput
              label="Email"
              value={user?.email || ''}
              mode="outlined"
              editable={isEditing}
              keyboardType="email-address"
              style={styles.input}
            />
          </View>
          
          <View style={styles.inputContainer}>
            <TextInput
              label="Telefone"
              value={user?.telefone || ''}
              mode="outlined"
              editable={isEditing}
              keyboardType="phone-pad"
              style={styles.input}
            />
          </View>
          
          <View style={styles.inputContainer}>
            <TextInput
              label="Documento"
              value={user?.documento || ''}
              mode="outlined"
              editable={isEditing}
              style={styles.input}
            />
          </View>
          
          {isEditing && (
            <Button
              mode="contained"
              onPress={handleSaveProfile}
              style={styles.saveButton}>
              Salvar Alterações
            </Button>
          )}
        </Card.Content>
      </Card>

      {/* Configurações */}
      <Card style={styles.settingsCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Configurações</Title>
          
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Notificações</Text>
              <Text style={styles.settingDescription}>
                Receber notificações push
              </Text>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
            />
          </View>
          
          <Divider style={styles.divider} />
          
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Modo Escuro</Text>
              <Text style={styles.settingDescription}>
                Usar tema escuro
              </Text>
            </View>
            <Switch
              value={darkModeEnabled}
              onValueChange={setDarkModeEnabled}
            />
          </View>
        </Card.Content>
      </Card>

      {/* Estatísticas */}
      <Card style={styles.statsCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Estatísticas</Title>
          
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>15</Text>
              <Text style={styles.statLabel}>Visitas</Text>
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

      {/* Ações */}
      <Card style={styles.actionsCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Ações</Title>
          
          <TouchableOpacity style={styles.actionItem}>
            <Text style={styles.actionLabel}>Alterar Senha</Text>
            <Text style={styles.actionIcon}>›</Text>
          </TouchableOpacity>
          
          <Divider style={styles.divider} />
          
          <TouchableOpacity style={styles.actionItem}>
            <Text style={styles.actionLabel}>Exportar Dados</Text>
            <Text style={styles.actionIcon}>›</Text>
          </TouchableOpacity>
          
          <Divider style={styles.divider} />
          
          <TouchableOpacity style={styles.actionItem}>
            <Text style={styles.actionLabel}>Política de Privacidade</Text>
            <Text style={styles.actionIcon}>›</Text>
          </TouchableOpacity>
          
          <Divider style={styles.divider} />
          
          <TouchableOpacity style={styles.actionItem}>
            <Text style={styles.actionLabel}>Termos de Uso</Text>
            <Text style={styles.actionIcon}>›</Text>
          </TouchableOpacity>
        </Card.Content>
      </Card>

      {/* Botão de Logout */}
      <View style={styles.logoutContainer}>
        <Button
          mode="contained"
          onPress={handleLogout}
          style={styles.logoutButton}
          buttonColor="#F44336">
          Sair da Conta
        </Button>
      </View>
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
  profileCard: {
    margin: 16,
    elevation: 2,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    backgroundColor: '#1976d2',
    marginRight: 16,
  },
  profileInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 4,
  },
  userRole: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 2,
  },
  userEmail: {
    fontSize: 14,
    color: '#666666',
  },
  editButton: {
    marginTop: 8,
  },
  detailsCard: {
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
  inputContainer: {
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#ffffff',
  },
  saveButton: {
    marginTop: 8,
  },
  settingsCard: {
    margin: 16,
    marginTop: 0,
    elevation: 2,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  settingInfo: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333333',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 14,
    color: '#666666',
  },
  divider: {
    marginVertical: 8,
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
    fontSize: 14,
    color: '#666666',
  },
  actionsCard: {
    margin: 16,
    marginTop: 0,
    elevation: 2,
  },
  actionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  actionLabel: {
    fontSize: 16,
    color: '#333333',
  },
  actionIcon: {
    fontSize: 20,
    color: '#666666',
  },
  logoutContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  logoutButton: {
    marginTop: 16,
  },
});

export default ProfileScreen;
