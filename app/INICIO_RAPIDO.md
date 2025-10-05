# 🚀 Guia Rápido de Início - TupaAcu Mobile

## Instalação Rápida

### Windows:
```bash
cd app
setup.bat
```

### Linux/macOS:
```bash
cd app
chmod +x setup.sh
./setup.sh
```

### Manual:
```bash
cd app
npm install
```

## Executando o App

### 1. Iniciar o Metro Bundler
```bash
npm start
```

### 2. Executar no Android
Em outro terminal:
```bash
npm run android
```

### 3. Executar no iOS (apenas macOS)
Em outro terminal:
```bash
npm run ios
```

## ⚙️ Configuração

### Arquivo .env
Crie um arquivo `.env` na raiz da pasta `app`:
```env
REACT_APP_API_BASE_URL=http://localhost:8080/api/v1
REACT_APP_ENV=development
```

## 🎯 Recursos Implementados

- ✅ Autenticação (Login, Registro, Recuperação de Senha)
- ✅ Dashboard com Estatísticas
- ✅ Gestão de Pessoas
- ✅ Gestão de Servidores
- ✅ Gestão de Visitas
- ✅ Organograma
- ✅ Configuração de Horários
- ✅ Sistema de Notificações
- ✅ Perfil do Usuário
- ✅ Configurações do App

## 🛠️ Comandos Úteis

```bash
# Limpar cache do Metro
npm start -- --reset-cache

# Executar testes
npm test

# Verificar erros de linting
npm run lint

# Formatar código
npm run format

# Build para Android
npm run build:android

# Build para iOS
npm run build:ios
```

## 📱 Teste em Dispositivos

### Android:
1. Conecte seu dispositivo via USB ou inicie um emulador
2. Ative a depuração USB nas configurações do desenvolvedor
3. Execute: `adb devices` para verificar conexão
4. Execute: `npm run android`

### iOS:
1. Abra o simulador do iOS
2. Execute: `npm run ios`

## 🐛 Resolução de Problemas

### Metro Bundler não inicia:
```bash
npm start -- --reset-cache
```

### Erro de dependências no Android:
```bash
cd android
gradlew clean
cd ..
npm run android
```

### Erro de dependências no iOS:
```bash
cd ios
pod deintegrate
pod install
cd ..
npm run ios
```

### Erro "command not found":
Certifique-se de que o React Native CLI está instalado:
```bash
npm install -g react-native-cli
```

## 📚 Documentação

- [React Native](https://reactnative.dev/)
- [React Navigation](https://reactnavigation.org/)
- [React Native Paper](https://callstack.github.io/react-native-paper/)
- [TypeScript](https://www.typescriptlang.org/)

## 🔐 Credenciais de Teste

Para testar o app, use as seguintes credenciais (se disponíveis no backend):

**Admin:**
- Email: admin@tupa.gov.br
- Senha: admin123

**Recepcionista:**
- Email: recepcionista@tupa.gov.br
- Senha: recep123

**Servidor:**
- Email: servidor@tupa.gov.br
- Senha: server123

**Visitante:**
- Email: visitante@email.com
- Senha: visit123

## 📞 Suporte

Para suporte técnico:
- Email: suporte@tupa.gov.br
- Telefone: (11) 99999-9999

---

**Desenvolvido pela equipe de TI da Prefeitura de Tupã**
