# TupaAcu Mobile

Aplicativo mobile para o Sistema de Recepção da Prefeitura de Tupã, desenvolvido com React Native.

## 🚀 Funcionalidades

- **Autenticação**: Login, registro e recuperação de senha
- **Dashboard**: Visão geral do sistema com estatísticas
- **Gestão de Pessoas**: Cadastro e gerenciamento de pessoas
- **Gestão de Servidores**: Cadastro e gerenciamento de servidores
- **Gestão de Visitas**: Agendamento e controle de visitas
- **Organograma**: Visualização da estrutura organizacional
- **Horários**: Configuração de horários de funcionamento
- **Notificações**: Sistema de notificações push
- **Perfil**: Gerenciamento de perfil do usuário
- **Configurações**: Personalização do aplicativo

## 📱 Plataformas Suportadas

- Android (API 21+)
- iOS (12.0+)

## 🛠️ Tecnologias Utilizadas

- **React Native**: Framework para desenvolvimento mobile
- **TypeScript**: Linguagem de programação
- **React Navigation**: Navegação entre telas
- **React Native Paper**: Biblioteca de componentes UI
- **React Hook Form**: Gerenciamento de formulários
- **Axios**: Cliente HTTP
- **AsyncStorage**: Armazenamento local
- **React Native Vector Icons**: Ícones
- **React Native Chart Kit**: Gráficos
- **React Native Calendars**: Calendários
- **React Native QR Code**: Códigos QR
- **React Native Toast Message**: Notificações toast

## 📋 Pré-requisitos

- Node.js (v16 ou superior)
- npm ou yarn
- Android Studio (para Android)
- Xcode (para iOS)
- React Native CLI

## 🔧 Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd app
```

2. Instale as dependências:
```bash
npm install
# ou
yarn install
```

3. Instale as dependências do iOS (apenas no macOS):
```bash
cd ios && pod install && cd ..
```

## 🚀 Executando o Projeto

### Android

1. Inicie o Metro bundler:
```bash
npm start
# ou
yarn start
```

2. Em outro terminal, execute o app:
```bash
npm run android
# ou
yarn android
```

### iOS

1. Inicie o Metro bundler:
```bash
npm start
# ou
yarn start
```

2. Em outro terminal, execute o app:
```bash
npm run ios
# ou
yarn ios
```

## 📁 Estrutura do Projeto

```
app/
├── src/
│   ├── components/          # Componentes reutilizáveis
│   │   ├── auth/           # Componentes de autenticação
│   │   └── common/         # Componentes comuns
│   ├── pages/              # Telas do aplicativo
│   │   ├── auth/           # Telas de autenticação
│   │   └── ...             # Outras telas
│   ├── services/           # Serviços de API
│   │   └── api/            # Configuração e serviços de API
│   ├── context/            # Contextos React
│   ├── hooks/              # Hooks personalizados
│   ├── utils/              # Utilitários e constantes
│   ├── types/              # Tipos TypeScript
│   └── navigation/         # Configuração de navegação
├── android/                # Configurações do Android
├── ios/                    # Configurações do iOS
└── package.json            # Dependências do projeto
```

## 🔐 Autenticação

O aplicativo utiliza JWT (JSON Web Token) para autenticação. O token é armazenado localmente usando AsyncStorage.

### Roles de Usuário

- **ADMIN**: Acesso total ao sistema
- **RECEPCIONISTA**: Acesso a recepção e visitas
- **SERVIDOR**: Acesso limitado às suas informações
- **VISITANTE**: Acesso apenas às suas visitas

## 📊 Funcionalidades por Role

### ADMIN
- Dashboard completo
- Gestão de pessoas
- Gestão de servidores
- Gestão de visitas
- Organograma
- Configuração de horários
- Configurações do sistema

### RECEPCIONISTA
- Dashboard
- Gestão de servidores
- Gestão de visitas
- Notificações

### SERVIDOR
- Dashboard
- Visualização de visitas
- Notificações
- Perfil

### VISITANTE
- Visualização de visitas
- Notificações
- Perfil

## 🎨 Design System

O aplicativo utiliza o Material Design 3 através da biblioteca React Native Paper, com tema personalizado para a Prefeitura de Tupã.

### Cores Principais
- **Primária**: #1976d2 (Azul)
- **Secundária**: #03dac6 (Ciano)
- **Sucesso**: #4CAF50 (Verde)
- **Aviso**: #FF9800 (Laranja)
- **Erro**: #F44336 (Vermelho)

## 📱 Responsividade

O aplicativo é otimizado para diferentes tamanhos de tela:
- Smartphones (portrait e landscape)
- Tablets (portrait e landscape)

## 🔔 Notificações

O sistema de notificações inclui:
- Notificações push
- Notificações toast
- Notificações in-app

## 📈 Gráficos e Estatísticas

O aplicativo inclui gráficos interativos para:
- Visitas por mês
- Visitas por status
- Estatísticas gerais do sistema

## 🛡️ Segurança

- Autenticação JWT
- Armazenamento seguro de tokens
- Validação de formulários
- Sanitização de dados
- HTTPS obrigatório

## 🧪 Testes

Para executar os testes:
```bash
npm test
# ou
yarn test
```

## 📦 Build de Produção

### Android
```bash
npm run build:android
# ou
yarn build:android
```

### iOS
```bash
npm run build:ios
# ou
yarn build:ios
```

## 🐛 Debugging

### Android
```bash
npx react-native log-android
```

### iOS
```bash
npx react-native log-ios
```

## 📝 Logs

O aplicativo inclui sistema de logs para:
- Erros de API
- Ações do usuário
- Performance
- Debug

## 🔄 Atualizações

O aplicativo suporta atualizações automáticas e notificações de novas versões.

## 📞 Suporte

Para suporte técnico:
- Email: suporte@tupa.gov.br
- Telefone: (11) 99999-9999
- Website: www.tupa.gov.br

## 📄 Licença

Este projeto é propriedade da Prefeitura de Tupã e está protegido por direitos autorais.

## 👥 Desenvolvimento

Desenvolvido pela equipe de TI da Prefeitura de Tupã.

---

**Versão**: 1.0.0  
**Última Atualização**: 15/01/2024
