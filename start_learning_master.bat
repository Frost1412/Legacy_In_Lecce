@echo off
setlocal
cd /d "%~dp0"
title Learning Master Server

echo ==================================================
echo   Learning Master - Dang khoi dong...
echo ==================================================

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
echo Nho chon "Add Python to PATH" khi cai dat.
pause
exit /b 1

:create_venv
echo Dang tao moi truong rieng .venv...
%PY_BOOTSTRAP% -m venv .venv
if errorlevel 1 goto setup_error

:check_python
"%PY_EXE%" -c "import sys; sys.exit(0 if sys.version_info >= (3, 10) else 1)" >nul 2>nul
if errorlevel 1 (
  echo [LOI] Python trong .venv khong phai phien ban 3.10 tro len.
  echo Hay doi ten hoac xoa rieng thu muc .venv, sau do chay lai file nay.
  pause
  exit /b 1
)

echo Dang dam bao cac thu vien trong requirements.txt...
"%PY_EXE%" -m pip install -r requirements.txt
if errorlevel 1 goto setup_error

echo Dang mo trinh duyet tai http://127.0.0.1:5000 ...
start "" cmd /c "timeout /t 2 /nobreak >nul & start "" http://127.0.0.1:5000"
echo.
echo Server dang chay. Giu cua so nay mo trong khi su dung.
echo Nhan Ctrl+C hoac dong cua so de dung server.
echo.
"%PY_EXE%" app.py

echo.
echo [THONG BAO] Server da dung.
pause
exit /b 0

:setup_error
echo.
echo [LOI] Khong the tao moi truong hoac cai thu vien.
echo Kiem tra ket noi Internet, quyen ghi thu muc du an va requirements.txt.
pause
exit /b 1
