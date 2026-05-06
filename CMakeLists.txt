cmake_minimum_required(VERSION 3.10)

project(WoltApp)

set(CMAKE_CXX_STANDARD 11)

set(CMAKE_CXX_STANDARD_REQUIRED ON)

# Ensure headers in src/ are found
include_directories(src)

# Required for Google Test (TDD requirement)
find_package(GTest REQUIRED)
include_directories(${GTEST_INCLUDE_DIRS})

# The actual logic files
set(SOURCE_FILES 
    src/DataManager.cpp
    src/RecommendationEngine.cpp 
)

# The main program
add_executable(WoltApp main.cpp ${SOURCE_FILES})

# The test runner
add_executable(runTests tests/DataManagerTest.cpp tests/RecommendationEngineTest.cpp ${SOURCE_FILES})

# This automatically provides the 'main' function for your tests
<<<<<<< HEAD
target_link_libraries(runTests GTest::gtest GTest::gtest_main pthread)
=======
target_link_libraries(runTests GTest::gtest GTest::gtest_main pthread)
>>>>>>> origin/main
