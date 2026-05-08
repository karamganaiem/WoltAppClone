# Product Recommendation System (CLI)

## Project Overview
[cite_start]This project is a C++ command-line interface (CLI) designed to provide product recommendations to users[cite: 26]. [cite_start]It identifies users with similar tastes based on shared product views and suggests items using a specific similarity algorithm[cite: 23, 24].

## Key Features
* [cite_start]**Persistent Storage**: All data added via the system is automatically saved to files and reloaded upon startup[cite: 33, 34].
* **Command Support**:
    * [cite_start]`add [userid] [productids...]`: Registers products viewed by a specific user[cite: 28, 29].
    * [cite_start]`recommend [userid] [productid]`: Provides up to 10 product recommendations[cite: 37, 38].
    * [cite_start]`help`: Displays all available commands[cite: 41, 42].
* [cite_start]**Robust Architecture**: Designed using **SOLID** principles and **Loose Coupling** to allow for future extensions, such as different storage methods or I/O sources[cite: 50, 51, 54].
* [cite_start]**Docker Integration**: The application is containerized for consistent deployment and testing.

## Project Structure
[cite_start]The project follows a strict organizational hierarchy[cite: 60]:
* [cite_start]`/src`: Contains all C++ source files (`.cpp`) and headers (`.h`)[cite: 58, 60].
* [cite_start]`/data`: Stores the persistent data files used by the application[cite: 60].
* [cite_start]`README.md`: Application documentation and instructions[cite: 59, 61].
* [cite_start]`Dockerfile`: Configuration for building the Docker image.

## Getting Started

### Prerequisites
* [cite_start]C++ Compiler (supporting standard libraries)[cite: 26, 96].
* [cite_start]Docker.
* [cite_start]Google Test (GTest) for running unit tests[cite: 84, 96].

### Installation & Running with Docker
1. **Build the Image**:
   ```bash
   docker build -t recommendation-system .