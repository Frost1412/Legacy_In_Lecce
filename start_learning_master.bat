@echo off
cd /d "%~dp0"
title Learning Master Server

echo ==================================================
echo   Learning Master - Dang khoi dong...
echo ==================================================

set "PY_EXE="

:: 1. Uu tien .venv neu da co san va hoat dong
if exist ".venv\Scripts\python.exe" goto check_venv
goto find_system_python

:check_venv
".venv\Scripts\python.exe" -c "import sys; sys.exit(0 if sys.version_info[0]==3 else 1)" >nul 2>nul
if not errorlevel 1 set PY_EXE=".venv\Scripts\python.exe"
if defined PY_EXE goto check_flask

:find_system_python
:: 2. Thu lenh python trong PATH (loai tru stub Microsoft Store)
python -c "import sys; sys.exit(0 if sys.version_info[0]==3 else 1)" >nul 2>nul
if not errorlevel 1 set "PY_EXE=python"
if defined PY_EXE goto check_flask

:: 3. Thu Python Launcher (py -3)
py -3 -c "import sys; sys.exit(0 if sys.version_info[0]==3 else 1)" >nul 2>nul
if not errorlevel 1 set "PY_EXE=py -3"
if defined PY_EXE goto check_flask

:: 4. Thu cac thu muc cai dat Python pho bien tren Windows
for /d %%D in ("%LOCALAPPDATA%\Programs\Python\Python3*") do if exist "%%D\python.exe" set PY_EXE="%%D\python.exe"
if defined PY_EXE goto check_flask

for /d %%D in ("C:\Python3*") do if exist "%%D\python.exe" set PY_EXE="%%D\python.exe"
if defined PY_EXE goto check_flask

if exist "%USERPROFILE%\anaconda3\python.exe" set PY_EXE="%USERPROFILE%\anaconda3\python.exe"
if defined PY_EXE goto check_flask

if exist "%USERPROFILE%\miniconda3\python.exe" set PY_EXE="%USERPROFILE%\miniconda3\python.exe"
if defined PY_EXE goto check_flask

echo [LOI] Khong tim thay Python 3 tren may.
echo Hay cai dat Python 3 tu https://www.python.org/downloads/ (nho tich "Add Python to PATH").
echo.
pause
exit /b 1

:check_flask
echo [1/3] Da tim thay Python: %PY_EXE%
%PY_EXE% -c "import flask" >nul 2>nul
if not errorlevel 1 goto launch_app

if not exist ".venv\Scripts\python.exe" goto create_venv
goto install_flask

:create_venv
echo [2/3] Dang tao moi truong ao (.venv)...
%PY_EXE% -m venv .venv
if not errorlevel 1 set PY_EXE=".venv\Scripts\python.exe"

:install_flask
echo [2/3] Dang cai dat thu vien can thiet (Flask)...
%PY_EXE% -m pip install -r requirements.txt
if errorlevel 1 goto pip_error
goto launch_app

:pip_error
echo.
echo [LOI] Cai dat Flask that bai. Hay kiem tra ket noi mang hoac quyen ghi.
pause
exit /b 1

:launch_app
echo [3/3] Dang mo trinh duyet tai http://127.0.0.1:5000 ...
start "" cmd /c "ping -n 3 127.0.0.1 >nul & start "" http://127.0.0.1:5000"

echo.
echo Server dang chay! Hay giu cua so nay mo khi dang hoc.
echo (Dong cua so nay hoac nhan Ctrl+C de tat server)
echo.

%PY_EXE% app.py

echo.
echo [THONG BAO] Server da dung.
pause
