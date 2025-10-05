import React, {createContext, useContext, useReducer, useEffect} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api/axiosConfig';

interface User {
  id: string;
  nome: string;
  email: string;
  papel: string;
  status: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

interface AuthContextType extends AuthState {
  login: (email: string, senha: string) => Promise<{success: boolean; error?: string}>;
  logout: () => void;
  hasRole: (role: string) => boolean;
  hasAnyRole: (roles: string[]) => boolean;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,
};

type AuthAction =
  | {type: 'LOADING'}
  | {type: 'LOGIN_SUCCESS'; payload: {user: User; token: string}}
  | {type: 'LOGOUT'}
  | {type: 'ERROR'; payload: string}
  | {type: 'CLEAR_ERROR'};

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'LOADING':
      return {...state, isLoading: true, error: null};
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      };
    case 'ERROR':
      return {
        ...state,
        error: action.payload,
        isLoading: false,
      };
    case 'CLEAR_ERROR':
      return {...state, error: null};
    default:
      return state;
  }
};

export const AuthProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Função para decodificar o token JWT
  const decodeJwt = (token: string) => {
    try {
      const payload = token.split('.')[1];
      const decoded = JSON.parse(atob(payload));
      return decoded;
    } catch (e) {
      return null;
    }
  };

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const token = await AsyncStorage.getItem('authToken');
        const userData = await AsyncStorage.getItem('user');

        if (token && userData) {
          const user = JSON.parse(userData);
          const decodedToken = decodeJwt(token);
          
          if (decodedToken && decodedToken.exp * 1000 > Date.now()) {
            const userPapel = decodedToken.papel;
            const updatedUser = {...user, papel: userPapel};

            dispatch({
              type: 'LOGIN_SUCCESS',
              payload: {user: updatedUser, token},
            });
          } else {
            await AsyncStorage.multiRemove(['authToken', 'user']);
            dispatch({type: 'LOGOUT'});
          }
        } else {
          dispatch({type: 'LOGOUT'});
        }
      } catch (error) {
        await AsyncStorage.multiRemove(['authToken', 'user']);
        dispatch({type: 'LOGOUT'});
      }
    };

    initializeAuth();
  }, []);

  const login = async (email: string, senha: string) => {
    try {
      dispatch({type: 'LOADING'});
      
      const response = await api.post('/auth/login', {email, senha});
      const {token, user} = response.data;

      if (!token) {
        throw new Error('Token não recebido do servidor');
      }

      // Salvar no AsyncStorage
      await AsyncStorage.setItem('authToken', token);
      await AsyncStorage.setItem('user', JSON.stringify(user));
      
      // Atualizar estado
      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: {user, token},
      });
      
      return {success: true};
    } catch (error: any) {
      let errorMessage = 'Erro ao fazer login';
      
      if (error.response) {
        const {status, data} = error.response;
        
        if (status === 401) {
          errorMessage = data?.message || 'Email ou senha incorretos';
        } else if (status === 400) {
          errorMessage = data?.message || 'Dados inválidos';
        } else if (status >= 500) {
          errorMessage = 'Erro interno do servidor';
        } else {
          errorMessage = data?.message || `Erro ${status}`;
        }
      } else if (error.request) {
        errorMessage = 'Erro de conexão. Verifique sua internet.';
      } else {
        errorMessage = error.message;
      }
      
      dispatch({type: 'ERROR', payload: errorMessage});
      return {success: false, error: errorMessage};
    }
  };

  const logout = async () => {
    await AsyncStorage.multiRemove(['authToken', 'user']);
    dispatch({type: 'LOGOUT'});
  };

  const hasRole = (role: string) => {
    return state.user?.papel === role;
  };

  const hasAnyRole = (roles: string[]) => {
    return roles.includes(state.user?.papel || '');
  };

  const clearError = () => {
    dispatch({type: 'CLEAR_ERROR'});
  };

  const value: AuthContextType = {
    ...state,
    login,
    logout,
    hasRole,
    hasAnyRole,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
};
