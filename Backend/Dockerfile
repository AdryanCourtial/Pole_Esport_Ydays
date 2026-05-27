FROM node:20-alpine

WORKDIR /app

# Copie les fichiers de dépendances
COPY package*.json ./
COPY tsconfig.json ./
COPY config.json ./
COPY prisma ./prisma

# Installe les dépendances
RUN npm install

# Copie le code source
COPY src ./src
COPY lib ./lib

# Génère le client Prisma
RUN npx prisma generate

EXPOSE 8000

CMD ["npm", "run", "dev"]
