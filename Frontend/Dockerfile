FROM node:20-alpine

WORKDIR /app

# Copie les fichiers de dépendances
COPY package*.json ./
COPY tsconfig.json ./
COPY tsconfig.app.json ./
COPY tsconfig.node.json ./
COPY vite.config.ts ./
COPY eslint.config.js ./

# Installe les dépendances
RUN npm install

# Copie le code source
COPY src ./src
COPY public ./public
COPY index.html ./

EXPOSE 5173

CMD ["npm", "run", "dev"]
