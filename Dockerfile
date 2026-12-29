FROM node:26-alpine

ENV NODE_ENV=production

RUN apk add --no-cache git

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production --no-optional || npm install --only=production --no-optional

COPY . .

EXPOSE 3000

USER node

CMD ["node", "server.js"]