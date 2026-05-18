@e@echo off
echo Deploiement QAI...

echo.
echo Deploiement vers vmmonitoring...
scp -r .\qai_common\* adminmonitor@192.168.71.10:/opt/qai_common/
scp -r .\qaimonitor\* adminmonitor@192.168.71.10:/opt/qaimonitor/
if errorlevel 1 goto erreur

echo.
echo Deploiement vers Raspberry...
scp -r .\qai_common\* adminmonitor@192.168.70.13:/opt/qai_common/
scp -r .\qai\* adminmonitor@192.168.70.13:/opt/qai/
if errorlevel 1 goto erreur

echo.
echo Deploiement termine.
exit /b 0

:erreur
echo.
echo ERREUR pendant le deploiement.
exit /b 1