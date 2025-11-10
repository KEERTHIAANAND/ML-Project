@echo off
echo ========================================
echo   Rain Prediction App Setup & Start
echo ========================================
echo.

echo Installing Python dependencies...
cd backend
pip install -r requirements.txt
echo.

echo Starting Flask backend server...
start "Backend Server" cmd /k "python app.py"
echo Backend server starting at http://localhost:5000
echo.

echo Starting React frontend...
cd ..\frontend
start "Frontend Server" cmd /k "npm start"
echo Frontend will open at http://localhost:3000
echo.

echo ========================================
echo   Both servers are starting!
echo   Backend:  http://localhost:5000
echo   Frontend: http://localhost:3000
echo ========================================
echo.
echo Press any key to exit this setup script...
pause > nul