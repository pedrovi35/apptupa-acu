export interface User {
  id: string;
  nome: string;
  email: string;
  papel: string;
  status: string;
  telefone?: string;
  documento?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Servidor {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  matricula: string;
  cargo: string;
  departamento: string;
  situacao: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Pessoa {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  documento: string;
  tipoDocumento: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Visita {
  id: string;
  visitanteNome: string;
  visitanteEmail: string;
  visitanteTelefone: string;
  visitanteDocumento: string;
  servidorNome: string;
  servidorId: string;
  dataVisita: string;
  horaVisita: string;
  motivo: string;
  status: string;
  observacoes?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Horario {
  id: string;
  diaSemana: string;
  horaInicio: string;
  horaFim: string;
  ativo: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface Notificacao {
  id: string;
  titulo: string;
  mensagem: string;
  tipo: string;
  prioridade: string;
  lida: boolean;
  userId: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface OrganogramaItem {
  id: string;
  nome: string;
  cargo: string;
  departamento: string;
  nivel: number;
  parentId?: string;
  filhos?: OrganogramaItem[];
}

export interface DashboardStats {
  totalPessoas: number;
  totalServidores: number;
  totalVisitas: number;
  visitasPendentes: number;
  visitasAprovadas: number;
  visitasRejeitadas: number;
  visitasConcluidas: number;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface LoginRequest {
  email: string;
  senha: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface RegisterRequest {
  nome: string;
  email: string;
  senha: string;
  confirmarSenha: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface CreatePessoaRequest {
  nome: string;
  email: string;
  telefone: string;
  documento: string;
  tipoDocumento: string;
}

export interface CreateServidorRequest {
  nome: string;
  email: string;
  telefone: string;
  matricula: string;
  cargo: string;
  departamento: string;
}

export interface CreateVisitaRequest {
  visitanteNome: string;
  visitanteEmail: string;
  visitanteTelefone: string;
  visitanteDocumento: string;
  servidorId: string;
  dataVisita: string;
  horaVisita: string;
  motivo: string;
}

export interface UpdateVisitaRequest {
  status: string;
  observacoes?: string;
}

export interface CreateHorarioRequest {
  diaSemana: string;
  horaInicio: string;
  horaFim: string;
}

export interface NavigationItem {
  path: string;
  label: string;
  icon: string;
  roles: string[];
}

export interface ThemeColors {
  primary: string;
  primaryContainer: string;
  secondary: string;
  secondaryContainer: string;
  tertiary: string;
  tertiaryContainer: string;
  surface: string;
  surfaceVariant: string;
  background: string;
  error: string;
  errorContainer: string;
  onPrimary: string;
  onPrimaryContainer: string;
  onSecondary: string;
  onSecondaryContainer: string;
  onTertiary: string;
  onTertiaryContainer: string;
  onSurface: string;
  onSurfaceVariant: string;
  onError: string;
  onErrorContainer: string;
  outline: string;
  outlineVariant: string;
  shadow: string;
  scrim: string;
  inverseSurface: string;
  inverseOnSurface: string;
  inversePrimary: string;
}
