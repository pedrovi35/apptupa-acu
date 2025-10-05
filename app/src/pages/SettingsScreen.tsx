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
  Switch,
  Divider,
  Button,
  TextInput,
  RadioButton,
} from 'react-native-paper';
import Toast from 'react-native-toast-message';

const SettingsScreen: React.FC = () => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);
  const [autoSyncEnabled, setAutoSyncEnabled] = useState(true);
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const [language, setLanguage] = useState('pt');
  const [theme, setTheme] = useState('light');

  const handleSaveSettings = () => {
    // Aqui você implementaria a lógica de salvamento das configurações
    Toast.show({
      type: 'success',
      text1: 'Sucesso',
      text2: 'Configurações salvas com sucesso',
    });
  };

  const handleResetSettings = () => {
    Alert.alert(
      'Confirmar Reset',
      'Tem certeza que deseja resetar todas as configurações para os valores padrão?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Resetar',
          style: 'destructive',
          onPress: () => {
            setNotificationsEnabled(true);
            setDarkModeEnabled(false);
            setAutoSyncEnabled(true);
            setBiometricEnabled(false);
            setLanguage('pt');
            setTheme('light');
            
            Toast.show({
              type: 'success',
              text1: 'Sucesso',
              text2: 'Configurações resetadas',
            });
          },
        },
      ]
    );
  };

  const handleClearCache = () => {
    Alert.alert(
      'Confirmar Limpeza',
      'Tem certeza que deseja limpar o cache da aplicação?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Limpar',
          style: 'destructive',
          onPress: () => {
            Toast.show({
              type: 'success',
              text1: 'Sucesso',
              text2: 'Cache limpo com sucesso',
            });
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Title style={styles.headerTitle}>Configurações</Title>
        <Text style={styles.headerSubtitle}>Personalize sua experiência</Text>
      </View>

      {/* Configurações Gerais */}
      <Card style={styles.settingsCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Configurações Gerais</Title>
          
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
          
          <Divider style={styles.divider} />
          
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Sincronização Automática</Text>
              <Text style={styles.settingDescription}>
                Sincronizar dados automaticamente
              </Text>
            </View>
            <Switch
              value={autoSyncEnabled}
              onValueChange={setAutoSyncEnabled}
            />
          </View>
          
          <Divider style={styles.divider} />
          
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Autenticação Biométrica</Text>
              <Text style={styles.settingDescription}>
                Usar impressão digital ou face ID
              </Text>
            </View>
            <Switch
              value={biometricEnabled}
              onValueChange={setBiometricEnabled}
            />
          </View>
        </Card.Content>
      </Card>

      {/* Configurações de Idioma */}
      <Card style={styles.settingsCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Idioma</Title>
          
          <View style={styles.radioGroup}>
            <TouchableOpacity
              style={styles.radioItem}
              onPress={() => setLanguage('pt')}>
              <RadioButton
                value="pt"
                status={language === 'pt' ? 'checked' : 'unchecked'}
                onPress={() => setLanguage('pt')}
              />
              <Text style={styles.radioLabel}>Português (Brasil)</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.radioItem}
              onPress={() => setLanguage('en')}>
              <RadioButton
                value="en"
                status={language === 'en' ? 'checked' : 'unchecked'}
                onPress={() => setLanguage('en')}
              />
              <Text style={styles.radioLabel}>English</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.radioItem}
              onPress={() => setLanguage('es')}>
              <RadioButton
                value="es"
                status={language === 'es' ? 'checked' : 'unchecked'}
                onPress={() => setLanguage('es')}
              />
              <Text style={styles.radioLabel}>Español</Text>
            </TouchableOpacity>
          </View>
        </Card.Content>
      </Card>

      {/* Configurações de Tema */}
      <Card style={styles.settingsCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Tema</Title>
          
          <View style={styles.radioGroup}>
            <TouchableOpacity
              style={styles.radioItem}
              onPress={() => setTheme('light')}>
              <RadioButton
                value="light"
                status={theme === 'light' ? 'checked' : 'unchecked'}
                onPress={() => setTheme('light')}
              />
              <Text style={styles.radioLabel}>Claro</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.radioItem}
              onPress={() => setTheme('dark')}>
              <RadioButton
                value="dark"
                status={theme === 'dark' ? 'checked' : 'unchecked'}
                onPress={() => setTheme('dark')}
              />
              <Text style={styles.radioLabel}>Escuro</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.radioItem}
              onPress={() => setTheme('auto')}>
              <RadioButton
                value="auto"
                status={theme === 'auto' ? 'checked' : 'unchecked'}
                onPress={() => setTheme('auto')}
              />
              <Text style={styles.radioLabel}>Automático</Text>
            </TouchableOpacity>
          </View>
        </Card.Content>
      </Card>

      {/* Configurações de Sincronização */}
      <Card style={styles.settingsCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Sincronização</Title>
          
          <View style={styles.inputContainer}>
            <TextInput
              label="Intervalo de Sincronização (minutos)"
              value="30"
              mode="outlined"
              keyboardType="numeric"
              style={styles.input}
            />
          </View>
          
          <View style={styles.inputContainer}>
            <TextInput
              label="URL do Servidor"
              value="https://api.tupa.gov.br"
              mode="outlined"
              style={styles.input}
            />
          </View>
          
          <Button
            mode="outlined"
            onPress={() => {
              Toast.show({
                type: 'info',
                text1: 'Info',
                text2: 'Testando conexão...',
              });
            }}
            style={styles.testButton}>
            Testar Conexão
          </Button>
        </Card.Content>
      </Card>

      {/* Ações de Manutenção */}
      <Card style={styles.settingsCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Manutenção</Title>
          
          <TouchableOpacity
            style={styles.actionItem}
            onPress={handleClearCache}>
            <View style={styles.actionInfo}>
              <Text style={styles.actionLabel}>Limpar Cache</Text>
              <Text style={styles.actionDescription}>
                Remove dados temporários
              </Text>
            </View>
            <Text style={styles.actionIcon}>›</Text>
          </TouchableOpacity>
          
          <Divider style={styles.divider} />
          
          <TouchableOpacity
            style={styles.actionItem}
            onPress={() => {
              Toast.show({
                type: 'info',
                text1: 'Info',
                text2: 'Exportando dados...',
              });
            }}>
            <View style={styles.actionInfo}>
              <Text style={styles.actionLabel}>Exportar Dados</Text>
              <Text style={styles.actionDescription}>
                Baixar backup dos dados
              </Text>
            </View>
            <Text style={styles.actionIcon}>›</Text>
          </TouchableOpacity>
          
          <Divider style={styles.divider} />
          
          <TouchableOpacity
            style={styles.actionItem}
            onPress={() => {
              Toast.show({
                type: 'info',
                text1: 'Info',
                text2: 'Verificando atualizações...',
              });
            }}>
            <View style={styles.actionInfo}>
              <Text style={styles.actionLabel}>Verificar Atualizações</Text>
              <Text style={styles.actionDescription}>
                Procurar por novas versões
              </Text>
            </View>
            <Text style={styles.actionIcon}>›</Text>
          </TouchableOpacity>
        </Card.Content>
      </Card>

      {/* Botões de Ação */}
      <View style={styles.actionButtonsContainer}>
        <Button
          mode="contained"
          onPress={handleSaveSettings}
          style={styles.saveButton}>
          Salvar Configurações
        </Button>
        
        <Button
          mode="outlined"
          onPress={handleResetSettings}
          style={styles.resetButton}
          buttonColor="#F44336"
          textColor="#ffffff">
          Resetar Configurações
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
  settingsCard: {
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
  radioGroup: {
    marginTop: 8,
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  radioLabel: {
    fontSize: 16,
    color: '#333333',
    marginLeft: 8,
  },
  inputContainer: {
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#ffffff',
  },
  testButton: {
    marginTop: 8,
  },
  actionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  actionInfo: {
    flex: 1,
  },
  actionLabel: {
    fontSize: 16,
    color: '#333333',
    marginBottom: 4,
  },
  actionDescription: {
    fontSize: 14,
    color: '#666666',
  },
  actionIcon: {
    fontSize: 20,
    color: '#666666',
  },
  actionButtonsContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  saveButton: {
    marginBottom: 12,
  },
  resetButton: {
    marginBottom: 8,
  },
});

export default SettingsScreen;
