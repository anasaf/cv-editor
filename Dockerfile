# Utilise Node LTS
FROM node:18

# Répertoire de travail
WORKDIR /app

# Copier package.json et installer deps
COPY package*.json ./
RUN npm install

# Copier le reste du code
COPY . .

# Exposer le port
EXPOSE 3000

# Lancer le serveur
CMD ["node", "server.js"]
