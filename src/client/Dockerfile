# Use lightweight official Python image
FROM python:3.11-slim

# Set working directory inside the container
WORKDIR /app

# Copy the Python client files (main.py, tcp_client.py)
COPY . .

# The default command (can be overridden by docker-compose)
CMD ["python3", "main.py"]