# Use an official Node image for build stage
FROM node:20-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package files first and install dependencies
COPY package.json package-lock.json ./
RUN npm ci

# Copy the rest of the app source
COPY . .

# Build the Next.js app
RUN npm run build

# Production image
FROM node:20-alpine AS runner
WORKDIR /app

# Install only production dependencies
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Copy built files and public assets
COPY --from=builder /app/.next .next
COPY --from=builder /app/public ./public
COPY --from=builder /app/next.config.ts ./next.config.ts
COPY --from=builder /app/package.json ./package.json

# Expose the port the app runs on
EXPOSE 9040

# Use the same start command as package.json
CMD ["npm", "start"]
