# Stage 1: Build
FROM node:20 AS build

WORKDIR /app

# Copy dependencies
COPY package*.json ./
RUN npm install

# Copy source code
COPY . .

# Build the Vite project
RUN npm run build   # creates /app/dist

# Stage 2: Serve with nginx
FROM nginx:alpine

# Copy the Vite build folder
COPY --from=build /app/dist /usr/share/nginx/html

# Expose port 3000
EXPOSE 3000

# Run nginx
CMD ["nginx", "-g", "daemon off;"]
