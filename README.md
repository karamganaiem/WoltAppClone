##  About the Application KEMOLT 

## System Architecture & Integration

This full-stack application connects a dynamic client interface to a high-performance backend processing ecosystem:

* **Frontend Engine (`wolt-app/`):** An application built entirely with **React**. It manages the visual layout layers, client-side route guards, custom hooks, and dynamic style states. It communicates asynchronously with the API gateway using standard browser `fetch` operations.
* **Backend REST Gateway (`API/`):** The **Node.js/Express** web server from Exercise 3. Built using a strict MVC (Model-View-Controller) architecture, it acts as our central REST API gateway. It exposes secure endpoints, manages individual route access using JSON Web Token (JWT) inspection, and handles data payload validations.

---

## Technical Features Implemented

### 1. High-Fidelity UI & Theme Customization
* **Wolt-Inspired Design:** Screen layouts, interface workflows, and user discovery menus are styled to closely replicate the actual Wolt delivery app experience.
* **Dynamic Theme Context Matrix:** Integrated a dark/light mode toggle switch directly into the primary navigation bar header. It updates global application style tokens natively without triggering a page reload or state reset.

### 2. Live Data Operations (Zero Hard-Coding)
* **Dynamic Content Syncing:** Restaurant feeds, categorization grids, full context search bars, and individual menus pull fresh server records asynchronously. 
* **Bi-Directional Persistence:** Administrative updates and user mutations (like adding a new restaurant card or checking out a shopping cart order) are processed directly through the backend server layers rather than merely simulated on the screen.

### 3. JWT Authentication Lifecycle
* **Session Issuance:** Registering a profile (`POST /api/users`) or authenticating a user identity session (`POST /api/tokens`) dynamically returns a temporary JSON Web Token (JWT).
* **Token Injection:** The client caches this token locally and securely embeds it as a Bearer string inside the HTTP `Authorization` headers for all authenticated network resource requests.

---



## Clone the Repository

Before running the application, clone the project repository from GitHub:

```bash
git clone https://github.com/mariam589/WoltApp.git
```

Navigate to the project directory:

```bash
cd WoltApp
```

Switch to the Exercise 4 branch:

```bash
git checkout Exercise4
```

Make sure Docker Desktop is installed and running before continuing to the next steps.

---

## Docker Compose Workflows

### Build and Launch the Full Application

The entire application environment is launched using Docker Compose. This command builds and starts all required services for the project, including the backend services and the web application environment.

From the project root directory, run:

```bash
docker compose up --build
```

After the build process finishes successfully, open the browser and navigate to:

```text
http://localhost:5173
```

At this point, the WoltApp application should be available and ready to use.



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






