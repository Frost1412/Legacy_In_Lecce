@echo off
setlocal
cd /d "%~dp0"

set "PY_EXE=.venv\Scripts\python.exe"
if exist "%PY_EXE%" goto check_python

set "PY_BOOTSTRAP="
python -c "import sys; sys.exit(0 if sys.version_info >= (3, 10) else 1)" >nul 2>nul
if not errorlevel 1 set "PY_BOOTSTRAP=python"
if defined PY_BOOTSTRAP goto create_venv

py -3 -c "import sys; sys.exit(0 if sys.version_info >= (3, 10) else 1)" >nul 2>nul
if not errorlevel 1 set "PY_BOOTSTRAP=py -3"
if defined PY_BOOTSTRAP goto create_venv

echo [LOI] Can Python 3.10 tro len. Hay cai dat Python tu https://www.python.org/downloads/
exit /b 1

:create_venv
echo Dang tao moi truong rieng .venv...
%PY_BOOTSTRAP% -m venv .venv
if errorlevel 1 goto setup_error

:check_python
"%PY_EXE%" -c "import sys; sys.exit(0 if sys.version_info >= (3, 10) else 1)" >nul 2>nul
if errorlevel 1 (
  echo [LOI] Python trong .venv khong phai phien ban 3.10 tro len.
  exit /b 1
)

echo Dang dam bao cac thu vien trong requirements.txt...
"%PY_EXE%" -m pip install -r requirements.txt
if errorlevel 1 goto setup_error

echo Dang chay unit tests...
"%PY_EXE%" -B -m unittest discover -s tests -v
set "TEST_RESULT=%ERRORLEVEL%"
if not "%TEST_RESULT%"=="0" echo [LOI] Co test that bai. Xem chi tiet o phia tren.
exit /b %TEST_RESULT%

:setup_error
echo [LOI] Khong the tao moi truong hoac cai thu vien. Kiem tra mang va requirements.txt.
exit /b 1
