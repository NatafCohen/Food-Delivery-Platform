#ifndef SERVER_H
#define SERVER_H
#include <unistd.h>
#include <netinet/in.h>
#include <arpa/inet.h>
#include <stdexcept>
#include "ICommand.h"
#include <map>
#include "App.h"
#include "SocketIO.h"

// Server class responsible for managing the server
class Server {
private:
    int port;
    int serverSocket;

public:
    Server(int port);
    void start();
    void stop();
    int getSocketDescriptor();
    int acceptClient();
    void clientsLoop(map<string, ICommand*>& commands);
};

#endif