cmake_minimum_required(VERSION 3.10)
project(WoltApp)

find_package(GTest REQUIRED)

include_directories(src)

add_executable(wolt_app 
    src/ServerMain.cpp 
    src/App.cpp
    src/User.cpp 
    src/FileDataManager.cpp 
    src/PostCommand.cpp 
    src/PatchCommand.cpp
    src/HelpFunction.cpp
    src/GetAlgo.cpp
    src/GetCommand.cpp
    src/HelpCommand.cpp
    src/StdIO.cpp
    src/DeleteCommand.cpp
    src/Server.cpp
    src/SocketIO.cpp
    src/CommandHandler.cpp
    src/CommandParser.cpp
    src/BaseCommand.cpp
)

target_link_libraries(wolt_app pthread)

add_executable(runTests 
    src/User.cpp 
    src/FileDataManager.cpp 
    src/PostCommand.cpp 
    src/PatchCommand.cpp
    src/HelpFunction.cpp
    src/GetAlgo.cpp
    src/GetCommand.cpp
    src/HelpCommand.cpp
    src/DeleteCommand.cpp
    src/StdIO.cpp
    src/SocketIO.cpp
    src/Server.cpp
    src/CommandHandler.cpp
    src/CommandParser.cpp
    src/BaseCommand.cpp
    src/App.cpp
    tests/testPost.cpp
    tests/testPatch.cpp
    tests/testGet.cpp
    tests/testHelp.cpp
    tests/testSaveData.cpp
    tests/testLoadData.cpp
    tests/testDelete.cpp
    tests/testServer.cpp
    tests/testDeleteData.cpp
    tests/testStatusCode.cpp

)

target_link_libraries(runTests GTest::GTest GTest::Main pthread)