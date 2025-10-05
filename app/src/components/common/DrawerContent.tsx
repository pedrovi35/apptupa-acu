import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import {DrawerContentScrollView, DrawerContentComponentProps} from '@react-navigation/drawer';
import {useAuth} from '../../context/AuthContext';
import {NAVIGATION_ITEMS, ROLES} from '../../utils/constants';
import {getInitials} from '../../utils/formatters';

const DrawerContent: React.FC<DrawerContentComponentProps> = props => {
  const {user, logout} = useAuth();
  const {navigation} = props;

  const getVisibleItems = () => {
    return NAVIGATION_ITEMS.filter(item => 
      item.roles.includes(user?.papel || '')
    );
  };

  const visibleItems = getVisibleItems();

  const handleLogout = () => {
    logout();
    navigation.reset({
      index: 0,
      routes: [{name: 'Login'}],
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
    <View style={styles.container}>
      <DrawerContentScrollView {...props}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {getInitials(user?.nome || 'U')}
              </Text>
            </View>
          </View>
          <Text style={styles.userName}>{user?.nome}</Text>
          <Text style={styles.userRole}>{getRoleLabel(user?.papel || '')}</Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
        </View>

        {/* Navigation Items */}
        <View style={styles.menuContainer}>
          {visibleItems.map(item => (
            <TouchableOpacity
              key={item.path}
              style={styles.menuItem}
              onPress={() => {
                navigation.navigate(item.label);
                navigation.closeDrawer();
              }}>
              <Text style={styles.menuItemText}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Additional Menu Items */}
        <View style={styles.menuContainer}>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              navigation.navigate('Profile');
              navigation.closeDrawer();
            }}>
            <Text style={styles.menuItemText}>Perfil</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              navigation.navigate('Settings');
              navigation.closeDrawer();
            }}>
            <Text style={styles.menuItemText}>Configurações</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              navigation.navigate('Help');
              navigation.closeDrawer();
            }}>
            <Text style={styles.menuItemText}>Ajuda</Text>
          </TouchableOpacity>
        </View>
      </DrawerContentScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>Sair</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    padding: 20,
    backgroundColor: '#1976d2',
    alignItems: 'center',
  },
  avatarContainer: {
    marginBottom: 10,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1976d2',
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  userRole: {
    fontSize: 14,
    color: '#e3f2fd',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 12,
    color: '#e3f2fd',
  },
  menuContainer: {
    paddingVertical: 10,
  },
  menuItem: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  menuItemText: {
    fontSize: 16,
    color: '#333333',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  logoutButton: {
    backgroundColor: '#f44336',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  logoutButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default DrawerContent;
