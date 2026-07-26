# Use the official Node.js image as the base image
FROM node:20-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy the package.json and package-lock.json first to cache dependencies
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all the remaining project files into the container
COPY . .

# Expose the port Vite runs on
EXPOSE 5173

# Command to start the development server
CMD ["npm", "run", "dev", "--", "--host"]
