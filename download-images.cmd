@echo off
rem Copies your images, favicon and resume from Squarespace into this folder.
rem Run it BEFORE cancelling Squarespace. Running it again is safe.
cd /d "%~dp0"
echo Downloading the images the site uses...
curl.exe --config tools\site-files.txt
if errorlevel 1 goto failed
echo.
echo Downloading full-size originals as a backup...
curl.exe --config tools\original-files.txt
if errorlevel 1 goto failed
echo.
echo Done. Open index.html to see the site.
pause
exit /b 0
:failed
echo.
echo Something did not download. Check your connection and run this again.
pause
exit /b 1
