# KEMOLT App

## we work with two main additions:

1. **A new mobile app (`WoltPhoneApp/`)** — a **React Native / Expo (SDK 54)**
   client for the **Android emulator**. It consumes the same REST API and adds a
   management workspace where restaurant owners can perform full **CRUD** on their
   restaurant and its products (create/edit/delete, with image upload).
2. **MongoDB persistence in the API** — the backend previously stored data
   **in-memory** (data was lost on restart). It now uses **MongoDB with Mongoose**,
   so restaurants, products, users, and orders persist across restarts. Mongo runs
   as its own container.

Everything (MongoDB + API + the Expo bundler) is orchestrated together with
**Docker Compose**, so the whole stack starts with a single command.

## Project structure

| Folder | Description |
|--------|-------------|
| `API/` | **Node.js/Express** REST API (MVC), now backed by **MongoDB/Mongoose**. Handles JWT auth, validation, and image uploads (multer). |
| `WoltPhoneApp/` | **Expo / React Native** mobile app — the focus of this exercise. |

## Tech stack

- **Mobile:** React Native, Expo (SDK 54), Expo Router
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB
- **Auth:** JSON Web Tokens (JWT)
- **Docker:** Docker & Docker Compose

---

## Clone the Repository

```bash
git clone https://github.com/mariam589/WoltApp.git
cd WoltApp
```

Make sure **Docker Desktop** is installed and running before continuing.

---

# Running the App (Android emulator)

**Requirements:** Docker Desktop + an **Android emulator** with **Expo Go** (SDK 54).

One Docker Compose file at the repo root (`Docker-Compose-yml`) starts **MongoDB**, the
**API**, and the **Expo Metro bundler** together.

## Step 1 — Create the `.env` files

Both files must use **`10.0.2.2`** — the Android emulator's alias for the host
machine (your computer running Docker):

```bash
cp .env.example .env
cp WoltPhoneApp/.env.example WoltPhoneApp/.env
```

The templates already set `10.0.2.2`. No edits needed unless you changed them.

## Step 2 — Start everything

```bash
docker compose up --build
```

Wait until you see:

```text
wolt_api      | [WEB SERVER] Successfully listening on port 3000
wolt_api      | [SYSTEM] Database successfully seeded with: ...
wolt_mobile   | › Metro waiting on exp://10.0.2.2:8081
```

The API is on **http://localhost:3000** (seeded automatically). Metro is on port **8081**.

## Step 3 — Open the app in the emulator

1. Start an **Android emulator** \make sure you have **Expo Go** app on it (must support **SDK 54**).
3. In Expo Go, enter this URL manually:

```
exp://10.0.2.2:8081
```

The app loads the JS bundle from Metro and calls the API at `http://10.0.2.2:3000`.

When it connects, `docker compose logs -f mobile` will show an `Android Bundled …` line.

## Step 4 — Stop everything

```bash
docker compose down
```
---

## Working Process

Our team strictly followed Agile methodologies and integrated Git-JIRA workflows to collaborate effectively throughout this project:

* **Agile & JIRA Sprint Management:** We organized our development cycle into a formal Sprint, breaking down requirements into Epics, User Stories, and Tasks. We held status meetings twice a week to log project insights and map task dependencies ("is blocked by").
* **Dynamic Task Board Tracking:** Work items were monitored in real-time across custom status columns (`Backlog`, `In Progress`, `Code Review`, and `Done`). Tasks were always assigned to the active developer before work began.
* **Feature Branching & Git Integration:** We maintained a stable `main` branch and isolated all new developments within separate feature branches. Each branch was named using its corresponding JIRA issue ID to automatically sync code updates with our JIRA workspace.
* **Mandatory Pull Requests & Code Reviews:** To safeguard code quality, branches were never merged directly. Finishing a task required opening a Pull Request, moving the JIRA issue to `Code Review`, and obtaining manual reviews and explicit sign-offs from all other team members.



