FROM node:18-alpine AS base
WORKDIR /app

# Enable corepack for modern package managers (optional, using npm here)
# RUN corepack enable

COPY package*.json ./
COPY turbo.json ./
COPY packages ./packages
COPY apps/web/package*.json ./apps/web/

# Install dependencies
RUN npm ci

# Copy source
COPY apps/web ./apps/web

# Build the app
RUN npm run build --workspace=apps/web

EXPOSE 3000
CMD ["npm", "start", "--workspace=apps/web"]
