##  About the Application

This project implements the core backend for a food delivery application (Wolt-style). The web server is built with **Node.js** and **Express** using a strict **MVC (Model-View-Controller)** architecture , keeping the system modular, decoupled, and easily extendable. All data is managed **in-memory**.

###  Directory Structure

```text
├── API/
│   ├── controllers/      # Handles business logic & HTTP requests
│   ├── models/           # Manages in-memory data structures
│   ├── routes/           # Maps endpoints to HTTP methods
│   ├── utils/            # Shared utilities (Networking & translation)
│   └── app.js            # Main Express application entry point
└── src/                  # C++ core server from Exercise 2

```

###  C++ Backend Integration & ID Mapping

To handle complex system operations, the Node.js server communicates directly with the C++ server using a low-level network layer:

* **`tcpClient.js`**: Operates as a persistent TCP client socket that connects directly to the C++ core server to exchange data.


* **`idMapping.js`**: Resolves an architectural mismatch between the layers. The Node.js API layer uses modern **UUID strings** to manage entities, while the C++ backend utilizes localized sequence string identifiers. This utility provides a transparent, bi-directional translation map between both ID formats during live data exchanges.

###  Implemented API Features

* **User & Token Management**: Handles secure user registration, profile retrieval, and credential verification (`/api/users`, `/api/tokens`).


* **Restaurant & Menu CRUD**: Full support for creating, reading, updating, and deleting restaurants and their corresponding dish products.


* **Order Processing**: Allows authenticated users to create and fetch their order history (`/api/orders`).


* **Global Search Engine**: Filters and matches queries against both restaurant names and product descriptions simultaneously (`/api/search/:query`).


* **REST Standards**: Strictly communicates via **JSON payloads** (no HTML) and maps responses to exact HTTP status codes (e.g., `200`, `201`, `204`, `400`, `404`).

## 1. Clone the Repository

Clone the project from GitHub:

```bash
git clone <https://github.com/mariam589/WoltApp.git>
```

## Docker Compose Workflows

### 1. Build and Launch the Dual-Server Environment
This single command starts both the C++ Recommendation Server and the Python TCP client using Docker Compose on an internal virtual network.

```bash
docker-compose up --build -d
```

2. Verify the Microservice Connection
Check the web server logs to ensure the Node.js app successfully established its TCP bridge to the C++ backend:

Bash
docker-compose logs web_server
Expected Output:
You should see explicit confirmation that both servers are communicating:

[WEB SERVER] Successfully listening on port 3000
[TCP BRIDGE] Connected to C++ Recommendation Server at cpp_server:12345

Port Configuration
Because this application uses a microservice architecture, it utilizes two distinct ports to separate web traffic from internal backend processing:

Port 3000 (HTTP Web Server): This is the public-facing Node.js Express server. All frontend interactions and curl HTTP commands should be directed to this port (e.g., http://localhost:3000/api/...).

Port 12345 (TCP Bridge): This is the private internal port for the C++ Recommendation Engine. The Express server uses this strictly as a backstage pass to send raw background commands. You do not need to send commands directly to this port.

Important: The web server binds to 0.0.0.0 on port 3000 to ensure Docker properly routes external traffic into the container.

How to Change the Ports
If you need to run the application on different ports, you can modify them entirely through the docker-compose.yml file.

Changing the Web Server Port (Default: 3000)
To change the public port you use for curl commands (e.g., changing it to 8080), update the port mapping for the web_server service:

YAML
# Inside docker-compose.yml under web_server:
ports:
  - "8080:3000" # Maps local port 8080 to container port 3000
Changing the Internal TCP Bridge Port (Default: 12345)
If you need to change the internal C++ communication port, update the environment variables so Node.js knows where to find the new C++ port:

YAML
# Inside docker-compose.yml
services:
  cpp_server:
    ports:
      - "9000:9000" # Change C++ container port to 9000
      
  web_server:
    environment:
      - CPP_SERVER_PORT=9000 # Tell Node.js to connect to 9000
Important: After making any changes to the ports or docker-compose.yml file, you must rebuild the containers using docker-compose up --build -d.


## Running Examples

### 1.Running the System

The application was built and started using Docker Compose:

```bash
docker compose up --build
```

<img width="917" height="130" alt="Screenshot 2026-06-04 155154" src="https://github.com/user-attachments/assets/70e664df-1ecc-40e5-8bd6-963d6995d1d3" />



### 2. Create User
Creates a new user in the system. The server validates the provided information and returns the newly created user object together with a unique ID.
<img width="1761" height="362" alt="image" src="https://github.com/user-attachments/assets/2689669c-b1ed-4f1e-a34b-e2335a26b0e4" />


### 3. Get User
Retrieves a specific user by their unique ID. The server returns the user's information if the user exists in the system.
<img width="1817" height="323" alt="image" src="https://github.com/user-attachments/assets/a5958baa-0f7a-4124-87ff-743aeba70fa5" />


### 4. Create Restaurant
Creates a new restaurant in the system. The server validates the request and stores the restaurant with a unique ID.
<img width="1270" height="316" alt="image" src="https://github.com/user-attachments/assets/25892d41-fa02-47da-9a4b-fae3bf10a092" />


### 5. Get Restaurants
Retrieves all restaurants currently registered in the system. The server returns the complete list of restaurants in JSON format together with a `200 OK` response.
<img width="1451" height="284" alt="image" src="https://github.com/user-attachments/assets/ab88a094-3fe7-4382-ab37-eb56fa7e4421" />


### 6. Create Product
Creates a new product under an existing restaurant. The server stores the product and associates it with the specified restaurant.
<img width="1769" height="261" alt="image" src="https://github.com/user-attachments/assets/dd3a0a66-df97-4458-aaac-78a87beb12c2" />


### 7. Create Order
Creates a new order for an existing user. The server stores the order and associates it with the user account.
<img width="1820" height="388" alt="image" src="https://github.com/user-attachments/assets/9fcc24cf-39a1-4e2f-9804-1f78577ff811" />


### 8. Get Orders
Retrieves all orders associated with a specific user. The server returns the user's order history including the ordered items.
<img width="1817" height="349" alt="image" src="https://github.com/user-attachments/assets/51fc8c9b-d5d2-4eb6-b531-2cfe4a71ca74" />


### 9. Get Restaurant Products
Retrieves all products that belong to a specific restaurant. The server returns the associated products together with their identifiers.
<img width="1674" height="298" alt="image" src="https://github.com/user-attachments/assets/e6a00c3b-56fa-43dc-9fa2-c39b1a6de7e1" />


### 10. Input Validation
The API validates user input before creating resources. In this example, a user creation request is rejected because the password does not satisfy the security requirements, and the server returns detailed validation errors.
<img width="1819" height="380" alt="image" src="https://github.com/user-attachments/assets/d5569363-3c27-440d-b14d-50e8b4fee366" />


### 11. Error Handling
The API validates required request headers before processing protected operations. In this example, an order creation request is sent without the required `user-id` header, causing the server to reject the request and return an error response.
<img width="1291" height="343" alt="image" src="https://github.com/user-attachments/assets/5b30785b-5af5-4346-a967-e90b88c1f091" />


### Integration with Exercise 2 Recommendation Server

When a user retrieves a specific product, the Web API communicates with the Recommendation Server from Exercise 2 through a TCP connection.

To verify the integration:

1. The recommendation database (`DataBase.txt`) was initially empty.
2. A product was retrieved using:
   - Restaurant ID
   - Product ID
   - `x-user-id` header
3. The API returned `HTTP/1.1 200 OK`.
4. The Recommendation Server database was updated automatically.

Before:
 <img width="524" height="45" alt="image" src="https://github.com/user-attachments/assets/b4ea85f3-22f9-4160-ac58-6734a31bf4df" />

After:
<img width="1817" height="373" alt="image" src="https://github.com/user-attachments/assets/75ae31ba-9985-4a03-b172-f66fb31d558d" />
<img width="524" height="80" alt="image" src="https://github.com/user-attachments/assets/e7879451-2a66-4d1f-8d22-a662f738270b" />






