@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Install Node.js 18 or newer from https://nodejs.org & goto :fail)
where npm >nul 2>nul || (echo npm was not found & goto :fail)
pushd backend
call npm install || goto :fail
if not exist .env (
  copy .env.example .env >nul || goto :fail
  node -e "const f=require('fs');f.writeFileSync('.env',f.readFileSync('.env','utf8').replace('JWT_SECRET=','JWT_SECRET='+require('crypto').randomBytes(32).toString('hex')))" || goto :fail
)
popd
pushd frontend
call npm install || goto :fail
popd
echo.
echo Setup complete. Start MongoDB, then run "npm start" in backend
echo and "npm run dev" in frontend. Open http://localhost:5173
pause
exit /b 0
:fail
echo Setup failed. Fix the error above and run setup.bat again.
pause
exit /b 1
