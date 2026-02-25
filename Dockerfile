# --------- Stage 1: Build the Angular Application ---------
FROM node:20-alpine AS build
WORKDIR /app

# Copy package.json and install dependencies
COPY package*.json ./
RUN npm ci

# Copy full source and build
COPY . .
RUN npm run build --configuration=production

# --------- Stage 2: Serve the Application with NGINX ---------
FROM nginx:alpine

# Copy custom NGINX configuration
COPY nginx.conf /etc/nginx/nginx.conf

# Copy build output to NGINX HTML directory
# Note: Angular 17+ produces build inside dist/[project-name]/browser
COPY --from=build /app/dist/blog-fe/browser /usr/share/nginx/html

# Expose port (default 80)
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
