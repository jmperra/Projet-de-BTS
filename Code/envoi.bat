@echo off
echo Deploiement QAI vers vmmonitoring...

scp -r .\qaimonitor\. adminmonitor@192.168.71.10:/opt/qaimonitor/
if errorlevel 1 goto erreur

scp -r .\qai\. adminmonitor@192.168.70.13:/opt/qai/
if errorlevel 1 goto erreur

echo.
echo Deploiement termine.
exit /b 0

:erreur
echo.
echo ERREUR pendant le deploiement.
exit /b 1