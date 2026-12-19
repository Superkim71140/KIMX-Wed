@echo off
setlocal
cd /d "%~dp0"
set LOG=verify-log.txt
echo KIMX apply + verify  %DATE% %TIME% > %LOG%

echo [1/5] Remove files replaced by new code...
if exist public\llms.txt del /q public\llms.txt
if exist public\site.webmanifest del /q public\site.webmanifest
if exist src\components\ui\SmoothScroll.tsx del /q src\components\ui\SmoothScroll.tsx
if exist src\components\ui\MagneticButton.tsx del /q src\components\ui\MagneticButton.tsx
if exist src\components\home\TrustMetrics.tsx del /q src\components\home\TrustMetrics.tsx
if exist src\app\portfolio\page.tsx del /q src\app\portfolio\page.tsx
if exist .next rmdir /s /q .next

echo [2/5] Move unused heavy assets to _unused-assets (not deleted)...
if not exist _unused-assets mkdir _unused-assets
for %%F in (public\favicon.svg public\assets\videos\hero-video.mp4 "public\assets\images\admin-apartment-exasperated-by-annoying-bugs-while-programming.jpg" public\images\portfolio\Zontes-368e2.jpg public\images\portfolio\Zontes-368e3.jpg public\images\portfolio\Zontes-368e4.jpg public\images\portfolio\Zontes-368e5.jpg public\images\portfolio\Zontes-368e6.jpg public\images\portfolio\Zontes-368e7.jpg public\images\portfolio\Zontes-368e8.jpg) do if exist %%F move /y %%F _unused-assets\ >nul
for %%F in ("public\images\portfolio\Next.js.png" "public\images\portfolio\React.png" "public\images\portfolio\TypeScript.png" "public\images\portfolio\Tailwind CSS.png" "public\images\portfolio\Cloudflare.png" "public\images\portfolio\Google.png") do if exist %%F move /y %%F _unused-assets\ >nul
findstr /x /c:"/_unused-assets/" .gitignore >nul || echo /_unused-assets/>> .gitignore
findstr /x /c:"verify-log.txt" .gitignore >nul || echo verify-log.txt>> .gitignore

echo [3/5] npm uninstall lenis...
findstr /c:"\"lenis\"" package.json >nul && call npm uninstall lenis --no-audit --no-fund >> %LOG% 2>&1

echo [4/5] lint + build...
echo ===== LINT ===== >> %LOG%
call npm run lint >> %LOG% 2>&1
set LINT=%ERRORLEVEL%
echo ===== BUILD ===== >> %LOG%
call npm run build >> %LOG% 2>&1
set BUILD=%ERRORLEVEL%

echo [5/5] seo:check...
echo ===== SEO CHECK ===== >> %LOG%
call npm run seo:check >> %LOG% 2>&1
set SEO=%ERRORLEVEL%

echo.
echo ================= RESULT =================
echo  lint      : %LINT%   (0 = ok)
echo  build     : %BUILD%   (0 = ok)
echo  seo:check : %SEO%   (0 = ok)
echo  sizes warnings in build:
findstr /i /c:"sizes" %LOG%
echo  Full log: %CD%\%LOG%
echo ==========================================
pause
