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

---

## 1. Clone the Repository

Clone the project from GitHub:

```bash
git clone <https://github.com/mariam589/WoltApp.git>
```

## Docker Compose Workflows

### 2. Run the Unit Tests

This runs all Google Test unit tests inside a Docker container.

```bash
docker-compose up --build unittests
```

![alt text](image.png)

---

### 3. Run the Server

This boots up the C++ server and binds it to port `12345`.

```bash
docker-compose up --build server
```

![alt text](image-1.png)

---

### 4. Run the Interactive Client

This launches the Python client container and connects it to the server.

```bash
docker-compose run client
```

![alt text](image-2.png)


This automatically:
* Builds the server container
* Builds the client container
* Creates internal networking
* Starts the full system

## Port Configuration

The default port used in this project is:

```bash
12345
```

You may change the port by updating the server and client configuration files.

### Step 1 - Update the Dockerfile

Change:

```dockerfile
EXPOSE 12345
CMD ["./build/WoltApp", "12345"]
```

To:

```dockerfile
EXPOSE 8080
CMD ["./build/WoltApp", "8080"]
```

---

### Step 2 - Update `docker-compose.yml`

Change the server ports mapping:

```yaml
ports:
  - "12345:12345"
```

To:

```yaml
ports:
  - "8080:8080"
```

---

### Step 3 - Update the Client Command

Change:

```yaml
command: ["python3", "main.py", "server", "12345"]
```

To:

```yaml
command: ["python3", "main.py", "server", "8080"]
```

---

### Step 4 - Restart the Containers

```bash
docker compose up --build
```

Important:  
The server and client must use the same port number.