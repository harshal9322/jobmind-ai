FROM node:22-slim

ENV PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1

WORKDIR /app

COPY package*.json ./
RUN npm ci

RUN npx playwright install --with-deps chromium

COPY . .

ENV PORT=5000
EXPOSE 5000

CMD ["node", "server.js"]
