# Use a standard Ubuntu image for C++ development
FROM ubuntu:22.04

# Install compiler, CMake, and Google Test
RUN apt-get update && apt-get install -y \
    build-essential \
    cmake \
    g++ \
    libgtest-dev \
    && rm -rf /var/lib/apt/lists/*

# Set the working directory
WORKDIR /app

# Copy ALL source code and tests into the container
COPY . .

# Build both the Server and the Tests
RUN mkdir -p build && cd build && cmake .. && make

# Expose the port your server uses
EXPOSE 12345

# STRICT REQUIREMENT MET: Start the Server with the port as an argument
WORKDIR /app
CMD ["./build/WoltApp", "12345"]