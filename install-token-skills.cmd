@echo off
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -Command "Expand-Archive -LiteralPath 'token-skills.zip' -DestinationPath '.' -Force"
if errorlevel 1 (echo FAILED & pause & exit /b 1)
del token-skills.zip
echo Done: ponytail skills + SKILLS_GUIDE.md updated in .claude\skills
pause
