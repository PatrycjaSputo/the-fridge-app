ARG NODE_VERSION=24.14.0-alpine

FROM node:${NODE_VERSION} AS dev

# Set working directory inside the container
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies (including bcrypt/mongoose)
RUN npm install

# Copy rest of the source code
COPY . .

# Ensure the "node" user owns the application files
RUN chown -R node:node /app

# Switch to the built-in non-root "node" user
USER node

# Expose Express server port (commonly 3000)
EXPOSE 3000

# Run the Express server in development mode (e.g., using nodemon)
CMD ["npm", "run", "dev"]
