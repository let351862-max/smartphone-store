@echo off
cd /d "%~dp0"
chcp 65001 >nul
set PYTHONUTF8=1
".venv\Scripts\python.exe" -m uvicorn app:app --host 127.0.0.1 --port 8000
pause
