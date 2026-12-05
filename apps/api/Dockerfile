FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
COPY apps/api/package*.json apps/api/
COPY apps/mobile/package*.json apps/mobile/
COPY packages/shared/package*.json packages/shared/
RUN npm ci
COPY . .
RUN npm run build -w @wildpals/shared
RUN sed -i -E 's|"main": *"src/index.ts"|"main": "dist/index.js"|' packages/shared/package.json
RUN npm run build -w api
FROM node:20-alpine
# Patch the base image's bundled npm (ships vulnerable cross-spawn/tar); npm 12 needs Node 22+, so use npm 11
RUN npm install -g npm@11
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/packages/shared ./packages/shared
COPY --from=build /app/apps/api/dist ./dist
USER node
EXPOSE 3000
HEALTHCHECK CMD wget -qO- http://localhost:3000/healthz || exit 1
CMD ["node", "dist/index.js"]
