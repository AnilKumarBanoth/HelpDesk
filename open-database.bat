@echo off
echo Opening SQLite Database Browser...
echo.
echo Make sure you have DB Browser for SQLite installed!
echo Download from: https://sqlitebrowser.org
echo.
echo Starting backend to create database...
cd backend
start cmd /k "npm start"
echo.
echo Waiting 5 seconds for database to initialize...
timeout /t 5 /nobreak > nul
echo.
echo Opening database in DB Browser...
start "" "C:\Program Files\DB Browser for SQLite\DB Browser for SQLite.exe" "%~dp0backend\database\helpdesk.db"
echo.
echo Database should now be open in DB Browser for SQLite!
pause
