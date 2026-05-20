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



# Open/Closed Principle Analysis

---

## 1. Did changing the command names require modifying code that should be closed for modification?

Mostly no.

In Exercise 1, the application already used a command map:

```cpp
map<string, unique_ptr<ICommand>> commands;
```

The `App` class did not know specific command names.  
It only searched for the command inside the map and executed it.

Because of this, changing:

- `add` → `POST`
- `recommend` → `GET`

required only changing the command registration in `main.cpp`.

### What helped us in Exercise 1?

Using:

- `ICommand`
- command map

allowed us to change command names without changing the main application logic.

---

## 2. Did adding new commands require modifying code that should be closed for modification?

Mostly no.

The system was already built using the Command Pattern.

Each command was implemented as a separate class that inherits from `ICommand`.

To add:

- `PATCH`
- `DELETE`

we only:

1. Created new command classes
2. Registered them in the command map

Example:

```cpp
commands["PATCH"] = make_unique<PatchCommand>(dataManager);
commands["DELETE"] = make_unique<DeleteCommand>(dataManager);
```

The `App` class itself did not need changes.

### What helped us in Exercise 1?

Separating each command into its own class made the system easy to extend.

---

## 3. Did changing the command output require modifying code that should be closed for modification?

Yes.

In Exercise 1, commands printed directly using `cout`.

For example:

```cpp
cout << recommendations[i];
```

In Exercise 2, we needed to return responses like:

```text
200 Ok
400 Bad Request
201 Created
```

Because of this, we changed the design so commands return a string instead of printing directly.

### Old Design

```cpp
void execute(...)
```

### New Design

```cpp
string execute(...)
```

### How did we improve the design?

Now commands only create the response, and the `App` class sends it to the client.

This makes future output changes easier.

---

## 4. Did moving from console input/output to sockets require modifying code that should be closed for modification?

Only a little.

In Exercise 1, the business logic was already separated from the input/output logic.

Because of this:

- `DataManager`
- command classes
- recommendation logic

did not need major changes.

We mainly replaced:

```cpp
getline(in, command);
```

with:

```cpp
reader.readLine();
```

and added:

```cpp
writer.write(response);
```

### What helped us in Exercise 1?

The code already had good separation between:

- business logic
- parsing
- input/output

so switching to sockets was easier.

---

## 5. Is the current implementation ready for supporting multiple clients in the future?

Partially yes.

Right now the server handles one client at a time.

However, the design is modular:

- every client has its own `App` object
- socket reading/writing are separated into dedicated classes
- business logic is separated from networking

Because of this, adding multi-threading later will be easier.


without changing most of the system.

### What still needs improvement?

`DataManager` is shared between clients, so mutexes or locks would need to be added to make it thread-safe.
