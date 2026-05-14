cmake_minimum_required(VERSION 3.10)
project(WoltApp)

# Updated to C++17 to fix the Google Test error!
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# Ensure headers in src/ are found
include_directories(src)

# Required for Google Test
find_package(GTest REQUIRED)
include_directories(${GTEST_INCLUDE_DIRS})

# The core files shared by both the app and the tests
# Notice we added src/App.cpp back here!
set(MY_CORE_FILES 
    src/App.cpp
    src/dataManager/User.cpp
    src/dataManager/FileStorage.cpp
    src/dataManager/UserCache.cpp
    src/dataManager/DataManager.cpp
    src/recommendationEngine/RecommendationEngine.cpp
    src/commands/AddCommand.cpp
    src/commands/RecommendCommand.cpp
    src/ParseCommand.cpp
    src/commands/HelpCommand.cpp
    src/standardOutput/ConsoleOutput.cpp
    src/recommendationEngine/SimilarityCalculator.cpp
    src/recommendationEngine/RelevantUserFinder.cpp
    src/recommendationEngine/ProductScoreAggregator.cpp
    src/recommendationEngine/ProductRanker.cpp
    src/server/TcpServer.cpp # <-- ADDED: The new TCP Server implementation
)

# 1. Build the Main Application
# This creates the "WoltApp" executable using your main.cpp and core files
add_executable(WoltApp 
    src/main.cpp 
    ${MY_CORE_FILES}
)

# 2. Build the Test Runner 
# This creates the "runMyTests" executable
add_executable(runMyTests 
    tests/UserTest.cpp
    tests/DataManagerTest.cpp
    tests/RecommendationEngineTest.cpp
    tests/AddCommandTest.cpp
    tests/RecommendCommandTest.cpp
    tests/ParseCommandTest.cpp
    tests/HelpCommandTest.cpp
    tests/TcpServerTest.cpp # <-- ADDED: The new TCP Server tests
    ${MY_CORE_FILES}
)

# Link Google Test to the test runner
target_link_libraries(runMyTests GTest::gtest GTest::gtest_main pthread)