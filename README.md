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

### POST
Adds products for a user.

### GET
Returns product recommendations for a user.

### PATCH
Updates existing user product data.

### DELETE
Deletes products for a user.

### help
Displays all available commands.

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
* `/src/client`: Python TCP client application.
* `/src/dataManager`: Persistent storage and user data management.
* `/src/recommendationEngine`: Recommendation engine logic.
* `/src/tests`: Contains all unit tests.
* `/data`: Stores persistent data files.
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

## Running the System Locally

### Run the TCP Server

```bash
./build/WoltApp 12345
```

The server will start listening on port `12345`.

### Run the Python Client

Open another terminal and run:

```bash
python3 src/client/main.py 127.0.0.1 12345
```

---

## Port Configuration

The default examples in this README use port:

```bash
12345
```

However, you may use any available port you want.

### Example Using a Different Port

#### Run the Server

```bash
./build/WoltApp 8080
```

#### Run the Client

```bash
python3 src/client/main.py 127.0.0.1 8080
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

## Run the Server Container

```bash
docker run -it -p 12345:12345 recommendation-system ./build/WoltApp 12345
```

---

## Docker Compose Workflows

### 1. Run the Unit Tests

This runs all Google Test unit tests inside a Docker container.

```bash
docker-compose up --build unittests
```

![alt text](image.png)

---

### 2. Run the Server

This boots up the C++ server and binds it to port `12345`.

```bash
docker-compose up --build server
```

![alt text](image-1.png)

---

### 3. Run the Interactive Client

This launches the Python client container and connects it to the server.

```bash
docker-compose run client
```

![alt text](image-2.png)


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