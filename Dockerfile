FROM node:22.24.0-slim
WORKDIR /app
RUN npm ci --omit=dev
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
