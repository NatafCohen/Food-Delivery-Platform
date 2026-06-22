#include "Server.h"
#include <gtest/gtest.h>
#include <thread>
#include <unistd.h>
#include <sys/socket.h>
#include <arpa/inet.h>
using namespace std;


//test 1: tests that the server successfully accepts a client connection and returns a valid accepted socket
TEST(ServerTest, AcceptsClientConnection) {
    int port = 5555;
    int acceptedSocket = -1;
    thread serverThread([&]() {
        Server server(port);
        server.start();
        acceptedSocket = server.acceptClient();
    });
    sleep(1);
    int clientSocket = socket(AF_INET, SOCK_STREAM, 0);
    ASSERT_GE(clientSocket, 0);
    sockaddr_in serverAddress{};
    serverAddress.sin_family = AF_INET;
    serverAddress.sin_port = htons(port);
    inet_pton(AF_INET, "127.0.0.1", &serverAddress.sin_addr);
    int result = connect(clientSocket, (sockaddr*)&serverAddress, sizeof(serverAddress));
    ASSERT_EQ(result, 0);
    serverThread.join();
    ASSERT_GE(acceptedSocket, 0);
    close(clientSocket);
    close(acceptedSocket);
}

//test 2: tests that when the port is already in use, the server fails and throws a runtime_error 
TEST(ServerTest, ThrowsExceptionWhenPortAlreadyInUse) {
   int port = 5556;
    int blockingSocket = socket(AF_INET, SOCK_STREAM, 0);
    ASSERT_GE(blockingSocket, 0);
    sockaddr_in addr{};
    addr.sin_family = AF_INET;
    addr.sin_addr.s_addr = INADDR_ANY;
    addr.sin_port = htons(port);
    ASSERT_EQ(bind(blockingSocket, (sockaddr*)&addr, sizeof(addr)), 0);
    ASSERT_EQ(listen(blockingSocket, 1), 0);
    Server server(port);
    EXPECT_THROW(server.start(), runtime_error);
    close(blockingSocket);
}
