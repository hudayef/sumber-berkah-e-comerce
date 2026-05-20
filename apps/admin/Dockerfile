FROM node:18-alpine AS base
WORKDIR /app

COPY package*.json ./
COPY turbo.json ./
COPY packages ./packages
COPY apps/admin/package*.json ./apps/admin/

# Install dependencies
RUN npm ci

# Copy source
COPY apps/admin ./apps/admin

# Build the app
RUN npm run build --workspace=apps/admin

EXPOSE 3000
CMD ["npm", "start", "--workspace=apps/admin"]
