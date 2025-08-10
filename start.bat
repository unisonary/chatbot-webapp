@echo off
echo Starting ChatGPT 5 Chatbot...
echo.
echo Make sure you have:
echo 1. Node.js installed (https://nodejs.org/)
echo 2. A .env file with your OPENAI_API_KEY
echo.
echo Installing dependencies...
call npm install
echo.
echo Starting server...
call npm start
pause
