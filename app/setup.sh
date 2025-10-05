#!/bin/bash

# Script de instalação e configuração do projeto React Native

echo "🚀 Iniciando configuração do projeto TupaAcu Mobile..."

# Cores para output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Verificar se o Node.js está instalado
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js não encontrado. Por favor, instale o Node.js v16 ou superior.${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Node.js encontrado: $(node -v)${NC}"

# Verificar se o npm está instalado
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm não encontrado. Por favor, instale o npm.${NC}"
    exit 1
fi

echo -e "${GREEN}✅ npm encontrado: $(npm -v)${NC}"

# Limpar cache e node_modules se existirem
if [ -d "node_modules" ]; then
    echo -e "${BLUE}🗑️  Removendo node_modules antigo...${NC}"
    rm -rf node_modules
fi

if [ -f "package-lock.json" ]; then
    echo -e "${BLUE}🗑️  Removendo package-lock.json antigo...${NC}"
    rm -f package-lock.json
fi

# Instalar dependências
echo -e "${BLUE}📦 Instalando dependências...${NC}"
npm install

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Erro ao instalar dependências.${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Dependências instaladas com sucesso!${NC}"

# Verificar se estamos no macOS para configurar iOS
if [[ "$OSTYPE" == "darwin"* ]]; then
    if command -v pod &> /dev/null; then
        echo -e "${BLUE}📱 Configurando dependências do iOS...${NC}"
        cd ios
        pod install
        cd ..
        echo -e "${GREEN}✅ Dependências do iOS configuradas!${NC}"
    else
        echo -e "${RED}⚠️  CocoaPods não encontrado. Instale com: sudo gem install cocoapods${NC}"
    fi
fi

# Criar arquivo .env se não existir
if [ ! -f ".env" ]; then
    echo -e "${BLUE}📝 Criando arquivo .env...${NC}"
    cat > .env << EOF
REACT_APP_API_BASE_URL=http://localhost:8080/api/v1
REACT_APP_ENV=development
EOF
    echo -e "${GREEN}✅ Arquivo .env criado!${NC}"
fi

# Limpar cache do Metro
echo -e "${BLUE}🧹 Limpando cache do Metro...${NC}"
npx react-native start --reset-cache &
sleep 3
pkill -f "react-native start"

echo -e "${GREEN}✅ Cache limpo!${NC}"

# Mostrar instruções finais
echo -e "\n${GREEN}🎉 Configuração concluída com sucesso!${NC}\n"
echo -e "${BLUE}Para executar o projeto:${NC}"
echo -e "  ${GREEN}Android:${NC} npm run android"
echo -e "  ${GREEN}iOS:${NC}     npm run ios"
echo -e "  ${GREEN}Start:${NC}   npm start\n"
echo -e "${BLUE}Para mais informações, consulte o arquivo README.md${NC}\n"
