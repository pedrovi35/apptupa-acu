import {useState, useEffect} from 'react';
import {useAuth} from '../context/AuthContext';
import {ROLES} from '../utils/constants';

export const usePermissions = () => {
  const {user} = useAuth();

  const hasRole = (role: string) => {
    return user?.papel === role;
  };

  const hasAnyRole = (roles: string[]) => {
    return roles.includes(user?.papel || '');
  };

  const isAdmin = () => {
    return user?.papel === ROLES.ADMIN;
  };

  const isRecepcionista = () => {
    return user?.papel === ROLES.RECEPCIONISTA;
  };

  const isServidor = () => {
    return user?.papel === ROLES.SERVIDOR;
  };

  const isVisitante = () => {
    return user?.papel === ROLES.VISITANTE;
  };

  const canManagePessoas = () => {
    return hasAnyRole([ROLES.ADMIN]);
  };

  const canManageServidores = () => {
    return hasAnyRole([ROLES.ADMIN, ROLES.RECEPCIONISTA]);
  };

  const canManageVisitas = () => {
    return hasAnyRole([ROLES.ADMIN, ROLES.RECEPCIONISTA, ROLES.SERVIDOR, ROLES.VISITANTE]);
  };

  const canManageHorarios = () => {
    return hasAnyRole([ROLES.ADMIN]);
  };

  const canViewOrganograma = () => {
    return hasAnyRole([ROLES.ADMIN]);
  };

  const canViewDashboard = () => {
    return hasAnyRole([ROLES.ADMIN, ROLES.RECEPCIONISTA, ROLES.SERVIDOR]);
  };

  return {
    hasRole,
    hasAnyRole,
    isAdmin,
    isRecepcionista,
    isServidor,
    isVisitante,
    canManagePessoas,
    canManageServidores,
    canManageVisitas,
    canManageHorarios,
    canViewOrganograma,
    canViewDashboard,
  };
};
