
penser à arreter le service avant de lancer un test
et a activer l'environnement

source /opt/qai/venv315/bin/activate

sudo systemctl stop qai
cd /opt/qai/scripts

python testsunitaires/test_mesure_service_materiel.py