# Use official Node.js LTS image
FROM node:18

# Create app directory
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of your app
COPY .. .

# Create uploads directory used by multer
RUN mkdir -p uploads

# Expose the port your app runs on
EXPOSE 3000

# Start the app
CMD ["node", "index.js"]
