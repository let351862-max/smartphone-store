@echo off
setlocal
cd /d "%~dp0"
set "repo=%TEMP%\smartphone-%RANDOM%-%RANDOM%"
git clone --branch main --single-branch https://github.com/let351862-max/smartphone-store.git "%repo%" || goto failed
git -C "%repo%" switch -c feat/store-v3 || goto failed
if exist "%repo%\StoreV3" goto failed
mkdir "%repo%\StoreV3"
for %%f in (app.py admin.py import_v1.py test_store.py test_advisor.cjs requirements.txt schema.sql products.json Dockerfile .dockerignore .gitignore README.md HUONG_DAN.txt *.bat) do copy /Y "%%f" "%repo%\StoreV3\" >nul || goto failed
xcopy web "%repo%\StoreV3\web\" /E /I /Q || goto failed
git -C "%repo%" add -- StoreV3 || goto failed
git -C "%repo%" diff --cached --stat
git -C "%repo%" commit -m "Add FastAPI store, dashboard and tests" || goto failed
git -C "%repo%" push -u origin feat/store-v3 || goto failed
echo Branch feat/store-v3 pushed. Main unchanged.
pause
exit /b 0
:failed
echo Git error. Check access, Git name and email. Folder %repo%
pause
exit /b 1
