# Product Recommendation System (CLI)

## Project Overview
This project is a C++ command-line interface (CLI) designed to provide product recommendations to users. It identifies users with similar tastes based on shared product views and suggests items using a specific similarity algorithm.

## Key Features
* **Persistent Storage**: All data added via the system is automatically saved to files and reloaded upon startup.
* **Command Support**:
    * `add [userid] [productids...]`: Registers products viewed by a specific user.
    * `recommend [userid] [productid]`: Provides up to 10 product recommendations.
    * `help`: Displays all available commands.
* **Robust Architecture**: Designed using **SOLID** principles and **Loose Coupling** to allow for future extensions, such as different storage methods or I/O sources.
* **Docker Integration**: The application is containerized for consistent deployment and testing.

## Project Structure
The project follows a strict organizational hierarchy:
* `/src`: Contains all C++ source files (`.cpp`) and headers (`.h`).
* `/data`: Stores the persistent data files used by the application.
* `README.md`: Application documentation and instructions.
* `Dockerfile`: Configuration for building the Docker image.
* `/tests`: Contains the unit test source files and Google Test (GTest) configurations.
* `CMakeLists.txt`: The primary build configuration file for compiling the application and the test suite.  

## Getting Started

### Prerequisites
* C++ Compiler (supporting standard libraries).
* Docker.
* Google Test (GTest) for running unit tests.

### Installation & Running with Docker
1. **Build the Image**:
   ```bash
   docker build -t recommendation-system .

2. **run the application**:
   ```bash
   docker run -it recommendation-system

then we have two options :
1. **run the application**:
   ```bash
   ./build/WoltApp

2. **run the tests**:
   ```bash
   ./build/runMyTests

<img width="1713" height="1188" alt="Screenshot (218)" src="https://github.com/user-attachments/assets/7904a38a-9f51-47c7-9dab-5f2c9ca5b5a2" />
 

## Running Example:
## Help command
<img width="1155" height="200" alt="image" src="https://github.com/user-attachments/assets/3b05f26f-5587-4a0b-a723-122fe71bb051" />

## Add command 
<img width="600" height="167" alt="image" src="https://github.com/user-attachments/assets/ee01fbdc-e01e-4d20-909c-94bb0d5db354" />

## Recommend example 
<img width="589" height="400" alt="image" src="https://github.com/user-attachments/assets/2085bebe-0b22-4793-8136-e98ce40eae9a" />

## Invalid add 
<img width="588" height="210" alt="image" src="https://github.com/user-attachments/assets/809da3ec-9677-4cb1-a07e-f152ae5dd381" />

## Invalid recommend
<img width="582" height="208" alt="image" src="https://github.com/user-attachments/assets/9feb1056-2490-42a7-858d-318df82bb66b" />

## Presistence example 
<img width="612" height="293" alt="image" src="https://github.com/user-attachments/assets/887f4bd0-3aac-434e-8916-449a4349fc1a" />





 
