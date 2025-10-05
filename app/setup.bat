@echo off
REM Script de instalacao e configuracao do projeto React Native para Windows

echo ========================================
echo   TupaAcu Mobile - Instalacao
echo ========================================
echo.

REM Verificar se o Node.js esta instalado
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERRO] Node.js nao encontrado. Por favor, instale o Node.js v16 ou superior.
    pause
    exit /b 1
)

echo [OK] Node.js encontrado
node -v

REM Verificar se o npm esta instalado
where npm >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERRO] npm nao encontrado. Por favor, instale o npm.
    pause
    exit /b 1
)

echo [OK] npm encontrado
npm -v

REM Limpar cache e node_modules se existirem
if exist "node_modules" (
    echo.
    echo [INFO] Removendo node_modules antigo...
    rmdir /s /q node_modules
)

if exist "package-lock.json" (
    echo [INFO] Removendo package-lock.json antigo...
    del /f /q package-lock.json
)

REM Instalar dependencias
echo.
echo [INFO] Instalando dependencias...
call npm install

if %errorlevel% neq 0 (
    echo [ERRO] Erro ao instalar dependencias.
    pause
    exit /b 1
)

echo [OK] Dependencias instaladas com sucesso!

REM Criar arquivo .env se nao existir
if not exist ".env" (
    echo.
    echo [INFO] Criando arquivo .env...
    (
        echo REACT_APP_API_BASE_URL=http://localhost:8080/api/v1
        echo REACT_APP_ENV=development
    ) > .env
    echo [OK] Arquivo .env criado!
)

REM Limpar cache do Metro
echo.
echo [INFO] Limpando cache do Metro...
start /b npx react-native start --reset-cache
timeout /t 3 /nobreak >nul
taskkill /f /im node.exe >nul 2>&1

echo [OK] Cache limpo!

REM Mostrar instrucoes finais
echo.
echo ========================================
echo   Configuracao concluida com sucesso!
echo ========================================
echo.
echo Para executar o projeto:
echo   Android: npm run android
echo   Start:   npm start
echo.
echo Para mais informacoes, consulte o arquivo README.md
echo.
pause
