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

### 4. User Database Architecture

User profiles are persisted using MongoDB and Mongoose to ensure data remains available across application restarts and container rebuilds.

#### User Schema

| Field | Type | Description |
|---------|---------|---------|
| id | String | Application-level unique user identifier |
| username | String | Unique username used for authentication |
| password | String | User password |
| email | String | Optional unique email address |
| phonenumber | String | Optional unique phone number |
| profileImage | String | Path to the uploaded profile image |
| role | String | User role (`user`, `restaurantOwner`, `admin`) |
| latitude | Number | User latitude coordinate |
| longitude | Number | User longitude coordinate |
| createdAt | Date | Automatically generated creation timestamp |
| updatedAt | Date | Automatically generated update timestamp |

#### Entity Relationships

* A User can authenticate through the Login API and receive a JWT token.
* A User can place Orders that are associated with the user's unique identifier.
* A User's geographic coordinates are used for restaurant distance calculations and sorting.
* User records are stored in MongoDB collections through Mongoose document models.

---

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
git checkout Exercise5
```

Make sure Docker Desktop is installed and running before continuing to the next steps.

---

## Docker Compose Workflows

# Running the Backend Services

## Step 1 - Open a terminal

Open a terminal (PowerShell, Command Prompt, or VS Code Terminal).

## Step 2 - Navigate to the project root

Navigate to the root directory of the project (the folder that contains `docker-compose.yml`).

```bash
cd WoltApp
```

## Step 3 - Build and start all backend services

Run the following command:

```bash
docker compose up --build
```

This command will:

- Build the C++ recommendation server.
- Build the Node.js backend.
- Start the MongoDB database.
- Create and start all required containers.

Wait until the backend finishes starting successfully.

---

# Running the Mobile Application

## Step 4 - Open a new terminal

Leave the Docker Compose terminal running and open a second terminal.

## Step 5 - Navigate to the mobile project

```bash
cd WoltPhoneApp
```

## Step 6 - Install project dependencies

```bash
npm install
```

## Step 7 - Start the Expo development server

```bash
npx expo start
```

## Step 8 - Launch the Android emulator

After Expo starts, press:

```text
a
```

This will open the application in the Android Emulator.

At this point, the WoltApp application should be available and ready to use.

## Application Previews

<img src="https://github.com/user-attachments/assets/5f744429-74be-418b-950b-f116c2d60d30" alt="myapp1" width="500" />

<img src="https://github.com/user-attachments/assets/ecc28385-690b-47cf-95ed-a8379e3c2eb8" alt="myapp2" width="500" />

<img src="https://github.com/user-attachments/assets/581a52d3-cea1-4bb6-8f6c-56aaee560599" alt="myapp3" width="500" />

## Working Process

Our team strictly followed Agile methodologies and integrated Git-JIRA workflows to collaborate effectively throughout this project:

* **Agile & JIRA Sprint Management:** We organized our development cycle into a formal Sprint, breaking down requirements into Epics, User Stories, and Tasks. We held status meetings twice a week to log project insights and map task dependencies ("is blocked by").
* **Dynamic Task Board Tracking:** Work items were monitored in real-time across custom status columns (`Backlog`, `In Progress`, `Code Review`, and `Done`). Tasks were always assigned to the active developer before work began.
* **Feature Branching & Git Integration:** We maintained a stable `main` branch and isolated all new developments within separate feature branches. Each branch was named using its corresponding JIRA issue ID to automatically sync code updates with our JIRA workspace.
* **Mandatory Pull Requests & Code Reviews:** To safeguard code quality, branches were never merged directly. Finishing a task required opening a Pull Request, moving the JIRA issue to `Code Review`, and obtaining manual reviews and explicit sign-offs from all other team members.



