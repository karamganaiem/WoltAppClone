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


## (Team Contributions)

### Mariam
* **Architecture & Theming:** Initialized the core React app and created the global Wolt-inspired layout and CSS theme.
* **Navigation & Landing UI:** Implemented responsive guest/user navbars, the public landing page, and the main hero banner.
* **Admin CRUD & Uploads:** Built the restaurant management panels (Add/Edit/Delete) and integrated backend `multer` middleware for image uploads.

### Karam
* **Data Seeding & Home Layout:** Engineered the primary homepage matrix and built the backend infrastructure to seed initial application data on startup.
* **Storefront & Product Views:** Crafted the restaurant storefront page layouts, product dynamic grids, and menu display tracks.
* **Admin UI & Optimization:** Implemented frontend admin layouts for product catalog maintenance and streamlined static asset delivery pipelines.

### Eyad
* **Authentication & JWT:** Integrated secure JWT login/registration workflows across the client and server layers to protect restricted application views.
* **User Identity UI:** Designed and validated the user Sign-In and Sign-Up page components, connecting them directly to the backend API.
* **Cart & Order Tracking:** Developed the shopping bag system for real-time item collection and implemented the custom Order History page layout.


## Application Previews

<img width="1956" height="1612" alt="myapp3" src="https://github.com/user-attachments/assets/581a52d3-cea1-4bb6-8f6c-56aaee560599" />
<img width="990" height="1402" alt="myapp2" src="https://github.com/user-attachments/assets/ecc28385-690b-47cf-95ed-a8379e3c2eb8" />
<img width="1600" height="903" alt="myapp1" src="https://github.com/user-attachments/assets/5f744429-74be-418b-950b-f116c2d60d30" />





