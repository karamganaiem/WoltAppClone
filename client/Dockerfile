# Use lightweight official Python image
FROM python:3.11-slim

# Set working directory inside the container
WORKDIR /app

# Copy client source files into the container
COPY . .

# Run the interactive TCP client
ENTRYPOINT ["python3", "main.py"]