@echo off
setlocal
cd /d "%~dp0"
echo Projeto: gincanavirtudessesi
echo Publicacao SOMENTE das regras do Firestore.
echo O banco deve existir antes deste passo. O site continua no GitHub Pages.
where node >nul 2>nul
if errorlevel 1 goto semnode
where npx >nul 2>nul
if errorlevel 1 goto semnode
if not exist firestore.rules goto semarquivo
call npx --yes firebase-tools login
if errorlevel 1 goto falha
call npx --yes firebase-tools deploy --only firestore:rules --project gincanavirtudessesi
if errorlevel 1 goto falha
echo.
echo Regras publicadas. Siga INICIAR_FIREBASE.md para criar contas e perfis.
pause
exit /b 0
:semnode
echo Instale o Node.js LTS pelo site oficial nodejs.org e execute novamente.
pause
exit /b 1
:semarquivo
echo firestore.rules nao encontrado. Extraia todo o ZIP antes de executar.
pause
exit /b 1
:falha
echo.
echo Publicacao nao concluida. Confira o erro acima. Nenhum outro deploy sera executado.
pause
exit /b 1
