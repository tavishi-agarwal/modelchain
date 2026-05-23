FROM node:18-alpine

WORKDIR /app

# Copy dependency mappings
COPY package.json ./

# Clean install packages
RUN npm install

# Copy application code
COPY . .

# Expose Next.js default port
EXPOSE 3000

# Start hot-reload dev server
CMD ["npm", "run", "dev"]
