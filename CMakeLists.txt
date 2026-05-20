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
    src/commands/ParseCommand.cpp 
    src/commands/HelpCommand.cpp
    src/recommendationEngine/SimilarityCalculator.cpp
    src/recommendationEngine/RelevantUserFinder.cpp
    src/recommendationEngine/ProductScoreAggregator.cpp
    src/recommendationEngine/ProductRanker.cpp
    src/server/TcpServer.cpp
    src/server/SocketOutput.cpp
    src/server/SocketConnectionReader.cpp
)

# 1. Build the Main Application (Unchanged)
add_executable(WoltApp 
    src/main.cpp 
    ${MY_CORE_FILES}
)

# 2. Build the Test Runner 
add_executable(runMyTests 
    src/tests/UserTest.cpp
    src/tests/DataManagerTest.cpp
    src/tests/RecommendationEngineTest.cpp
    src/tests/PostCommandTest.cpp
    src/tests/PatchCommandTest.cpp
    src/tests/DeleteCommandTest.cpp
    src/tests/GetCommandTest.cpp
    src/tests/ParseCommandTest.cpp
    src/tests/HelpCommandTest.cpp
    src/tests/TcpServerTest.cpp
    src/tests/SocketOutputTest.cpp
    src/tests/SocketConnectionReaderTest.cpp
    src/tests/FileStorageTest.cpp
    ${MY_CORE_FILES}
)

# Link Google Test to the test runner
target_link_libraries(runMyTests GTest::gtest GTest::gtest_main pthread)