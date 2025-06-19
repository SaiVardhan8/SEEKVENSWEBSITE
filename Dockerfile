# Use the official Node.js image as the base image
FROM node:18-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json to the working directory
COPY package.json package-lock.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code to the working directory
COPY . .

# Copy the .env file to the container
COPY .env .env

# Build the application
RUN npm run build

# Expose the port the application runs on
EXPOSE 9040

# Start the application
CMD ["npm", "start"]
