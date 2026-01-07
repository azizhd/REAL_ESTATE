# Use official Node.js image
FROM node:20

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all backend files
COPY . .

# Expose port (make sure it matches your backend port)
EXPOSE 5000

# Start the backend
CMD ["node", "server.js"]
