cmake_minimum_required(VERSION 3.10)
project(WoltApp)

# Updated to C++14 to fix the Google Test error!
set(CMAKE_CXX_STANDARD 14)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# Ensure headers in src/ are found
include_directories(src)

# Required for Google Test
find_package(GTest REQUIRED)
include_directories(${GTEST_INCLUDE_DIRS})

# Notice: We completely removed App.cpp, main.cpp, and the Commands!
set(MY_CORE_FILES 
    src/User.cpp
    src/FileStorage.cpp
    src/UserCache.cpp
    src/DataManager.cpp
    src/RecommendationEngine.cpp 
)

# A special test runner just for your layer
add_executable(runMyTests 
    tests/UserTest.cpp
    tests/DataManagerTest.cpp 
    tests/RecommendationEngineTest.cpp 
    ${MY_CORE_FILES}
)

# Link Google Test
target_link_libraries(runMyTests GTest::gtest GTest::gtest_main pthread)