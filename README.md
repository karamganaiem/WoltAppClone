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
<img width="1536" height="960" alt="help-command" src="https://github.com/user-attachments/assets/4abfd9ad-1cd1-4b88-941f-900ee2089230" />

## Add command 
<img width="1536" height="960" alt="add-command" src="https://github.com/user-attachments/assets/5284a9bc-0809-4f77-90ca-add889105f17" />

## Recommend example 
<img width="1536" height="960" alt="recommend-example" src="https://github.com/user-attachments/assets/2d992eff-4bdc-4794-8a92-06603e1688d0" />

## Invalid add 
<img width="1536" height="960" alt="invalid-add" src="https://github.com/user-attachments/assets/77600ef0-8a24-4fbb-8692-33e627263bec" />

## Invalid recommend
<img width="1536" height="960" alt="invalid-recommend" src="https://github.com/user-attachments/assets/a17a5c18-e43b-4e23-bc3a-f38c73d169af" />

## Presistence example 
<img width="1536" height="960" alt="persistence-example" src="https://github.com/user-attachments/assets/e2bf5d93-2ff8-4633-9872-6e2a5811c692" />



### Help Command

![Help Command](images/help-command.png)

### Add Command

![Add Command](images/add-command.png)

### Recommendation Example

![Recommendation Example](images/recommend-example.png)

### Persistence Example

![Persistence Example](images/persistence-example.png)

### Invalid Add Input

![Invalid Add](images/invalid-add.png)

### Invalid Recommend Input

![Invalid Recommend](images/invalid-recommend.png)



 
