A) Préparer le projet Node (rapide)
Ouvre ton dossier projet (ex : cv-editor), puis :
# 1) initialiser
npm init -y

# 2) installer dépendances
npm install express mongoose dotenv cors sanitize-html

# (optionnel pour dev)
npm install -D nodemon

3) Test rapide (après install & run)
Démarre MongoDB (si local) :
    - macOS (Homebrew) :  brew services start mongodb/brew/mongodb-community — voir doc.MongoDB
    - Windows : lance le service via l’installateur MSI ou net start MongoDB.
    - Ubuntu : sudo systemctl start mongod après apt install selon la doc.

Lancer le serveur Node :
npm run dev   # si nodemon
# ou
npm start

Ouvre http://localhost:3000 -> édite ton CV -> clique “Sauvegarder mon CV”.
Vérifie en DB (mongosh ou MongoDB Compass) que les documents cvsections existent.

Exemple curl test /save-cv :
```
curl -X POST http://localhost:3000/save-cv \
  -H "Content-Type: application/json" \
  -d '{"profile":"<h2>Moi</h2>","experience":"<p>Dev</p>"}'

```
Vérifier /get-cv :
```
curl http://localhost:3000/get-cv | jq
```

4) Outils utiles & alternatives
MongoDB Compass (GUI) pour visualiser ta BDD (install depuis site MongoDB).

mongosh : shell moderne pour MongoDB (install séparément si besoin).

Atlas : si tu préfères cloud (pas besoin d’installer), crée un cluster, crée user, whitelist IP -> récupère la chaîne de connexion et mets-la dans MONGO_URI.



5) Sécurité & bonnes pratiques (rapide)
Sanitise toujours l’HTML côté serveur (je t’ai montré sanitize-html).
Authentification : protège les endpoints (/save-cv) si plusieurs utilisateurs.
Backup / exports si tu manipules données réelles.
Limite les balises/attributs autorisés pour éviter injections.




alors les lignes de code necessaire :
```
bash

brew update
```

install mangodb:
```
brew tap mongodb/brew
brew install mongodb-community@7.0
```
Étape 2 : Lancer le serveur MongoDB

Pour démarrer MongoDB en service (automatique au boot) :
```
 brew services start mongodb-community@7.0
```
Pour l’arrêter :
```
brew services stop mongodb-community@7.0
```
Une fois lancé, MongoDB écoute par défaut sur : mongodb://localhost:27017
🟢 Étape 3 : Vérifier l’installation
Lance le shell MongoDB : mongosh

Dans le shell, tu peux tester :
```
show dbs
use cv_editor
db.test.insertOne({ msg: "Hello Mongo!" })
db.test.find()
```

Si tu vois ton document msg: "Hello Mongo!", c’est que tout fonctionne ✅
🟢 Étape 4 : Installer le driver Node.js
Dans ton projet Node :
```
npm install mongoose

```


🟢 Étape 5 : Premier test
Lance MongoDB :
```
brew services start mongodb-community@7.0
```
Lance ton serveur :
```
node server.js
```
Teste avec un POST :
```
curl -X POST http://localhost:3000/save-cv \
-H "Content-Type: application/json" \
-d '{"profile": "<h2>Prénom Nom</h2>", "experience": "<p>Expérience...</p>"}'
```
Vérifie en récupérant :
```
curl http://localhost:3000/get-cv
```

Etape 6:
dans ton projet
```
npm install puppeteer
```

