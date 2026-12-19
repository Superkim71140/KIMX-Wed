@echo off
cd /d "%~dp0"
echo Installing Claude skills into %CD%\.claude\skills ...
powershell -NoProfile -ExecutionPolicy Bypass -Command "Expand-Archive -LiteralPath 'claude-skills.zip' -DestinationPath '.' -Force"
if errorlevel 1 (echo FAILED & pause & exit /b 1)
del claude-skills.zip
echo.
echo Done. Skills:
dir /b .claude\skills
echo.
echo Guide: .claude\skills\SKILLS_GUIDE.md
pause
