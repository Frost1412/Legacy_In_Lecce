@echo off
setlocal
cd /d "%~dp0"

set "PY_EXE="

if exist ".venv\Scripts\python.exe" set "PY_EXE=.venv\Scripts\python.exe"
if defined PY_EXE goto check_flask

python -c "import sys; sys.exit(0 if sys.version_info[0] == 3 else 1)" >nul 2>nul
if not errorlevel 1 set "PY_EXE=python"
if defined PY_EXE goto check_flask

py -3 -c "import sys; sys.exit(0 if sys.version_info[0] == 3 else 1)" >nul 2>nul
if not errorlevel 1 set "PY_EXE=py -3"
if defined PY_EXE goto check_flask

echo [LOI] Khong tim thay Python 3. Hay cai dat Python 3 va chay lai file nay.
exit /b 1

:check_flask
%PY_EXE% -c "import flask" >nul 2>nul
if not errorlevel 1 goto run_tests

if not exist ".venv\Scripts\python.exe" goto create_venv
goto install_requirements

:create_venv
echo Dang tao moi truong ao .venv...
%PY_EXE% -m venv .venv
if errorlevel 1 (
  echo [LOI] Khong tao duoc .venv.
  exit /b 1
)
set "PY_EXE=.venv\Scripts\python.exe"

:install_requirements
echo Dang cai dat cac thu vien can thiet...
%PY_EXE% -m pip install -r requirements.txt
if errorlevel 1 (
  echo [LOI] Cai dat thu vien that bai. Kiem tra ket noi mang va thu chay lai.
  exit /b 1
)

:run_tests
echo Dang chay toan bo unit tests...
%PY_EXE% -m unittest discover -s tests -v
set "TEST_RESULT=%ERRORLEVEL%"
if not "%TEST_RESULT%"=="0" echo [LOI] Co test that bai. Xem chi tiet o phia tren.
exit /b %TEST_RESULT%
