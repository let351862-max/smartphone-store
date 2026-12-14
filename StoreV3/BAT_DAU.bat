@echo off
setlocal
cd /d "%~dp0"
chcp 65001 >nul
set PYTHONUTF8=1
if not exist ".venv\Scripts\python.exe" python -m venv .venv
if not exist ".venv\Scripts\python.exe" py -3 -m venv .venv
set "PY=.venv\Scripts\python.exe"
if not exist ".venv\ready3" (
 "%PY%" -m pip install -r requirements.txt
 if errorlevel 1 goto failed
 echo OK >".venv\ready3"
)
if exist store.sqlite3 goto admincheck
echo [1] Giu du lieu V1/V2       [2] Tao cua hang moi
choice /C 12 /M "Chon 1 hoac 2"
if errorlevel 2 goto admincheck
"%PY%" import_v1.py
if errorlevel 1 goto failed
:admincheck
"%PY%" -c "import app,sys;sys.exit(0 if app.connect().execute('SELECT 1 FROM users WHERE admin=1').fetchone() else 1)"
if errorlevel 1 "%PY%" admin.py
"%PY%" -c "import app,sys;sys.exit(0 if app.connect().execute('SELECT 1 FROM users WHERE admin=1').fetchone() else 1)"
if errorlevel 1 goto failed
echo Mo http://127.0.0.1:8000 va giu cua so nay.
"%PY%" -m uvicorn app:app --host 127.0.0.1 --port 8000
pause
exit /b
:failed
echo Chua hoan tat. Kiem tra thong bao phia tren.
pause
exit /b 1
