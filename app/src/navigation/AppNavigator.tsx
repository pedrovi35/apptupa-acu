import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createDrawerNavigator} from '@react-navigation/drawer';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useAuth} from '../context/AuthContext';
import {ROLES, NAVIGATION_ITEMS} from '../utils/constants';

// Auth Screens
import LoginScreen from '../pages/auth/LoginScreen';
import RegisterScreen from '../pages/auth/RegisterScreen';
import ForgotPasswordScreen from '../pages/auth/ForgotPasswordScreen';

// Main Screens
import DashboardScreen from '../pages/DashboardScreen';
import HomeScreen from '../pages/HomeScreen';
import PessoasScreen from '../pages/PessoasScreen';
import ServidoresScreen from '../pages/ServidoresScreen';
import OrganogramaScreen from '../pages/OrganogramaScreen';
import VisitasScreen from '../pages/VisitasScreen';
import HorariosScreen from '../pages/HorariosScreen';
import NotificationsScreen from '../pages/NotificationsScreen';
import ProfileScreen from '../pages/ProfileScreen';
import SettingsScreen from '../pages/SettingsScreen';
import HelpScreen from '../pages/HelpScreen';

// Error Screens
import NotFoundScreen from '../pages/NotFoundScreen';
import UnauthorizedScreen from '../pages/UnauthorizedScreen';
import AccountSuspendedScreen from '../pages/AccountSuspendedScreen';

// Components
import LoadingScreen from '../components/common/LoadingScreen';
import DrawerContent from '../components/common/DrawerContent';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

const AuthStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
    }}>
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="Register" component={RegisterScreen} />
    <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
  </Stack.Navigator>
);

const MainTabNavigator = () => {
  const {user} = useAuth();
  
  const getVisibleTabs = () => {
    return NAVIGATION_ITEMS.filter(item => 
      item.roles.includes(user?.papel || '')
    );
  };

  const visibleTabs = getVisibleTabs();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopWidth: 1,
          borderTopColor: '#e0e0e0',
        },
        tabBarActiveTintColor: '#1976d2',
        tabBarInactiveTintColor: '#666666',
      }}>
      {visibleTabs.map(item => (
        <Tab.Screen
          key={item.path}
          name={item.label}
          component={getScreenComponent(item.path)}
          options={{
            tabBarIcon: ({color, size}) => (
              <Icon name={item.icon} size={size} color={color} />
            ),
          }}
        />
      ))}
    </Tab.Navigator>
  );
};

const getScreenComponent = (path: string) => {
  switch (path) {
    case '/dashboard':
      return DashboardScreen;
    case '/pessoas':
      return PessoasScreen;
    case '/servidores':
      return ServidoresScreen;
    case '/organograma':
      return OrganogramaScreen;
    case '/visitas':
      return VisitasScreen;
    case '/horarios':
      return HorariosScreen;
    case '/notifications':
      return NotificationsScreen;
    default:
      return HomeScreen;
  }
};

const MainDrawerNavigator = () => {
  const {user} = useAuth();
  
  const getVisibleDrawerItems = () => {
    return NAVIGATION_ITEMS.filter(item => 
      item.roles.includes(user?.papel || '')
    );
  };

  const visibleItems = getVisibleDrawerItems();

  return (
    <Drawer.Navigator
      drawerContent={props => <DrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          backgroundColor: '#ffffff',
          width: 280,
        },
        drawerActiveTintColor: '#1976d2',
        drawerInactiveTintColor: '#666666',
      }}>
      {visibleItems.map(item => (
        <Drawer.Screen
          key={item.path}
          name={item.label}
          component={getScreenComponent(item.path)}
          options={{
            drawerIcon: ({color, size}) => (
              <Icon name={item.icon} size={size} color={color} />
            ),
          }}
        />
      ))}
      <Drawer.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          drawerIcon: ({color, size}) => (
            <Icon name="account" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          drawerIcon: ({color, size}) => (
            <Icon name="cog" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Help"
        component={HelpScreen}
        options={{
          drawerIcon: ({color, size}) => (
            <Icon name="help-circle" size={size} color={color} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
};

const AppNavigator = () => {
  const {isAuthenticated, isLoading, user} = useAuth();

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (!isAuthenticated) {
    return <AuthStack />;
  }

  // Redirecionamento baseado no papel do usuário
  if (user?.papel === ROLES.VISITANTE) {
    return (
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}>
        <Stack.Screen name="Visitas" component={VisitasScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="Help" component={HelpScreen} />
      </Stack.Navigator>
    );
  }

  return <MainDrawerNavigator />;
};

export default AppNavigator;
