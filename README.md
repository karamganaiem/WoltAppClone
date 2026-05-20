# Product Recommendation System (CLI)

## Project Overview
This project is a Product Recommendation System built using C++ and Python with a TCP client-server architecture.

The system recommends products to users based on similarity between viewed products and shared user interests.

The project includes:
- A C++ TCP server
- A Python client
- Persistent file storage
- Docker and Docker Compose support
- Unit testing using Google Test (GTest)

---

## Key Features

* **Persistent Storage**: All data added via the system is automatically saved to files and reloaded upon startup.

* **TCP Client-Server Communication**:
    * The C++ server handles recommendation logic and storage.
    * The Python client communicates with the server using TCP sockets.

* **Command Support**:
    * `add [userid] [productids...]`: Registers products viewed by a specific user.
    * `recommend [userid] [productid]`: Provides up to 10 product recommendations.
    * `help`: Displays all available commands.

* **Robust Architecture**: Designed using **SOLID** principles and **Loose Coupling**.

* **Docker Integration**:
    * Dockerized server
    * Dockerized Python client
    * Docker Compose support

---

## Project Structure

The project follows a strict organizational hierarchy:

* `/src`: Contains all C++ server source files (`.cpp`) and headers (`.h`).
* `/src/server`: TCP server infrastructure and socket handling.
* `/src/commands`: Command implementations.
* `/client`: Python TCP client application.
* `/data`: Stores persistent data files.
* `/tests`: Contains all unit tests.
* `Dockerfile`: Docker configuration for the C++ server.
* `docker-compose.yml`: Runs the full system using Docker Compose.
* `CMakeLists.txt`: Main build configuration.
* `README.md`: Project documentation.

---

## Getting Started

### Prerequisites

* C++ Compiler (`g++`)
* CMake
* Python 3
* Docker Desktop
* Google Test (GTest)

### Recommended Environment

* Ubuntu / WSL2
* Visual Studio Code

---

## Clone the Repository

Clone the project from GitHub:

```bash
git clone <repository-url>
```

Example:

```bash
git clone https://github.com/your-repository/WoltApp.git
```

---

## Build the Project

From the project root directory:

```bash
mkdir build
cd build
cmake ..
make
```

---

## Running the System Locally

### Run the TCP Server

```bash
./build/WoltApp 5555
```

The server will start listening on port `5555`.

### Run the Python Client

Open another terminal and run:

```bash
python3 client/main.py 127.0.0.1 5555
```

---

## Port Configuration

The default examples in this README use port:

```bash
5555
```

However, you may use any available port you want.

### Example Using a Different Port

#### Run the Server

```bash
./build/WoltApp 8080
```

#### Run the Client

```bash
python3 client/main.py 127.0.0.1 8080
```

Important:  
The client and the server must use the same port number.

---

## Running Unit Tests

Run all tests using:

```bash
./build/runMyTests
```

---

## Docker Instructions

### Build the Server Docker Image

From the project root:

```bash
docker build -t recommendation-system .
```

---

### Run the Server Container

```bash
docker run -it -p 5555:5555 recommendation-system ./build/WoltApp 5555
```

---

## Python Client Docker

### Build the Client Docker Image

```bash
cd client

docker build -t wolt-client .
```

---

### Run the Client Container

```bash
docker run -it wolt-client host.docker.internal 5555
```

---

## Docker Compose

Run the entire system using:

```bash
docker compose up --build
```

This automatically:
* Builds the server container
* Builds the client container
* Creates internal networking
* Starts the full system