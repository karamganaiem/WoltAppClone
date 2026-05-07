# Use a standard Ubuntu image as the base
FROM ubuntu:22.04

# Prevent interactive prompts during apt installations
ENV DEBIAN_FRONTEND=noninteractive

# Install g++, make, cmake, and Google Test
RUN apt-get update && apt-get install -y \
    build-essential \
    g++ \
    cmake \
    libgtest-dev \
    && rm -rf /var/lib/apt/lists/*

# Compile the Google Test library (required on Ubuntu)
RUN cd /usr/src/gtest && \
    cmake CMakeLists.txt && \
    make && \
    cp lib/*.a /usr/lib/

# Set the working directory inside the container
WORKDIR /app

# Copy the entire project into the container
# This includes your src/ and data/ directories
COPY . .

# Create a build directory, run CMake, and compile the project
RUN mkdir -p build && \
    cd build && \
    cmake .. && \
    make

# By default, run the bash shell so you can easily choose what to execute.
# You can also set this to your main executable if you prefer.
CMD ["/bin/bash"]