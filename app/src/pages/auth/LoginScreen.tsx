import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {TextInput, Button, Card} from 'react-native-paper';
import {useForm, Controller} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';
import {loginSchema} from '../../utils/validators';
import {useAuth} from '../../context/AuthContext';
import {ROLES} from '../../utils/constants';
import Toast from 'react-native-toast-message';

const LoginScreen: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const {login, isAuthenticated, error, clearError} = useAuth();

  const {
    control,
    handleSubmit,
    formState: {errors},
    setFocus,
  } = useForm({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: '',
      senha: '',
    },
    mode: 'onChange',
  });

  useEffect(() => {
    if (error) {
      Toast.show({
        type: 'error',
        text1: 'Erro de Login',
        text2: error,
      });
      clearError();
    }
  }, [error, clearError]);

  const onSubmit = async (data: {email: string; senha: string}) => {
    if (isLoading) return;
    
    setIsLoading(true);
    
    try {
      const result = await login(data.email, data.senha);
      
      if (result.success) {
        Toast.show({
          type: 'success',
          text1: 'Sucesso',
          text2: 'Login realizado com sucesso!',
        });
      } else {
        Toast.show({
          type: 'error',
          text1: 'Erro de Login',
          text2: result.error || 'Email ou senha incorretos',
        });
      }
    } catch (err) {
      Toast.show({
        type: 'error',
        text1: 'Erro',
        text2: 'Erro de conexão. Verifique sua internet.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>Bem-vindo!</Text>
          <Text style={styles.subtitle}>Faça login para acessar o sistema</Text>
        </View>

        <Card style={styles.card}>
          <Card.Content>
            <Controller
              control={control}
              name="email"
              render={({field: {onChange, onBlur, value}}) => (
                <TextInput
                  label="Email"
                  value={value}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  mode="outlined"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                  error={!!errors.email}
                  style={styles.input}
                />
              )}
            />
            {errors.email && (
              <Text style={styles.errorText}>{errors.email.message}</Text>
            )}

            <Controller
              control={control}
              name="senha"
              render={({field: {onChange, onBlur, value}}) => (
                <TextInput
                  label="Senha"
                  value={value}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  mode="outlined"
                  secureTextEntry={!showPassword}
                  autoComplete="password"
                  error={!!errors.senha}
                  style={styles.input}
                  right={
                    <TextInput.Icon
                      icon={showPassword ? 'eye-off' : 'eye'}
                      onPress={() => setShowPassword(!showPassword)}
                    />
                  }
                />
              )}
            />
            {errors.senha && (
              <Text style={styles.errorText}>{errors.senha.message}</Text>
            )}

            <Button
              mode="contained"
              onPress={handleSubmit(onSubmit)}
              loading={isLoading}
              disabled={isLoading}
              style={styles.loginButton}>
              {isLoading ? 'Entrando...' : 'Entrar'}
            </Button>

            <View style={styles.footer}>
              <TouchableOpacity style={styles.linkButton}>
                <Text style={styles.linkText}>Esqueceu a senha?</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.linkButton}>
                <Text style={styles.linkText}>Não tem uma conta? Registre-se</Text>
              </TouchableOpacity>
            </View>
          </Card.Content>
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1976d2',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
  },
  card: {
    elevation: 4,
    borderRadius: 12,
  },
  input: {
    marginBottom: 16,
  },
  errorText: {
    color: '#f44336',
    fontSize: 12,
    marginTop: -12,
    marginBottom: 8,
  },
  loginButton: {
    marginTop: 8,
    marginBottom: 20,
  },
  footer: {
    alignItems: 'center',
  },
  linkButton: {
    marginVertical: 8,
  },
  linkText: {
    color: '#1976d2',
    fontSize: 14,
  },
});

export default LoginScreen;
