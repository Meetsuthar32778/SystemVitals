FROM node:22-slim as Builder
WORKDIR /app

RUN apt-get update && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

COPY package*.json ./

RUN npm ci

COPY prisma ./prisma/
RUN npx prisma generate

COPY . .

FROM node:22-slim as Runner
WORKDIR /app

RUN apt-get update && apt-get install -y openssl && rm -r /var/lib/apt/lists/*

ENV NODE_ENV=production

COPY package*.json ./
RUN npm ci --omit=dev

COPY --from=Builder /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=Builder /app/node_modules/@prisma ./node_modules/@prisma

COPY . . 
EXPOSE 5000

CMD ["node", "server.js"]