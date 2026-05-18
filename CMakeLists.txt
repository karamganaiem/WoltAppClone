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
set(MY_CORE_FILES 
    src/App.cpp
    src/dataManager/User.cpp
    src/dataManager/FileStorage.cpp
    src/dataManager/UserCache.cpp
    src/dataManager/DataManager.cpp
    src/recommendationEngine/RecommendationEngine.cpp
    src/commands/PostCommand.cpp
    src/commands/PatchCommand.cpp
    src/commands/DeleteCommand.cpp
    src/commands/GetCommand.cpp
    src/ParseCommand.cpp
    src/commands/HelpCommand.cpp
    src/recommendationEngine/SimilarityCalculator.cpp
    src/recommendationEngine/RelevantUserFinder.cpp
    src/recommendationEngine/ProductScoreAggregator.cpp
    src/recommendationEngine/ProductRanker.cpp
    src/server/TcpServer.cpp
    src/server/SocketOutput.cpp
    src/server/SocketConnectionReader.cpp # <-- Included in core files
)

# 1. Build the Main Application
add_executable(WoltApp 
    src/main.cpp 
    ${MY_CORE_FILES}
)

# 2. Build the Test Runner 
# Added the SocketConnectionReaderTest.cpp here
add_executable(runMyTests 
    tests/UserTest.cpp
    tests/DataManagerTest.cpp
    tests/RecommendationEngineTest.cpp
    tests/PostCommandTest.cpp
    tests/PatchCommandTest.cpp
    tests/DeleteCommandTest.cpp
    tests/GetCommandTest.cpp
    tests/ParseCommandTest.cpp
    tests/HelpCommandTest.cpp
    tests/TcpServerTest.cpp
    tests/SocketOutputTest.cpp
    tests/SocketConnectionReaderTest.cpp
    tests/FileStorageTest.cpp # <-- ADDED: New reader tests
    ${MY_CORE_FILES}
)

# Link Google Test to the test runner
target_link_libraries(runMyTests GTest::gtest GTest::gtest_main pthread)