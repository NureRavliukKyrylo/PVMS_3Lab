# 1. Build stage
FROM node:20-alpine AS build

# Set working directory inside container
WORKDIR /app

# Copy package.json and package-lock.json first (caching npm install)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the frontend code
COPY . .

# Build the React app with Vite
RUN npm run build

# 2. Production stage: serve with Nginx
FROM nginx:alpine

# Copy build output to Nginx html folder
COPY --from=build /app/dist /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start Nginx in foreground
CMD ["nginx", "-g", "daemon off;"]