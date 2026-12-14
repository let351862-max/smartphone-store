@echo off
cd /d "%~dp0"
if exist ".venv\Scripts\python.exe" goto install
python -m venv .venv
if errorlevel 1 py -3 -m venv .venv
:install
".venv\Scripts\python.exe" -m pip install -r requirements.txt
if errorlevel 1 goto failed
echo Setup complete. Open 02_admin.bat or 03_run.bat.
pause
exit /b 0
:failed
echo Setup failed. Check Python 3.12 and your internet connection.
pause
exit /b 1
