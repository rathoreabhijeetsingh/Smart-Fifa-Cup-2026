# Use the official lightweight Nginx image
FROM nginx:alpine

# Copy static assets into the Nginx default html directory
COPY . /usr/share/nginx/html

# Copy custom Nginx configuration for security headers and rate limiting
COPY nginx.conf /etc/nginx/nginx.conf

# Expose port 80 (Cloud Run handles SSL termination)
EXPOSE 80

# Start Nginx when the container starts
CMD ["nginx", "-g", "daemon off;"]
