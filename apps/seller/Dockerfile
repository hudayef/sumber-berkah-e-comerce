FROM node:18-alpine AS base
WORKDIR /app

COPY package*.json ./
COPY turbo.json ./
COPY packages ./packages
COPY apps/seller/package*.json ./apps/seller/

# Install dependencies
RUN npm ci

# Copy source
COPY apps/seller ./apps/seller

# Build the app
RUN npm run build --workspace=apps/seller

EXPOSE 3000
CMD ["npm", "start", "--workspace=apps/seller"]
