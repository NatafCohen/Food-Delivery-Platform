#include "Server.h"

using namespace std;
// Constructor to initialize the server with a specific port
Server::Server(int port){
    this->port=port;
    this->serverSocket=-1;
};

// Starts the server by creating a socket, binding it to the specified port, and listening for incoming connections
void Server::start() {
    serverSocket = socket(AF_INET, SOCK_STREAM, 0);
    if (serverSocket < 0) {
        throw runtime_error("socket failed");
    }
    sockaddr_in addr{};
    addr.sin_family = AF_INET;
    addr.sin_port = htons(port);
    addr.sin_addr.s_addr = INADDR_ANY;
    // Bind the socket to the specified port and start listening for incoming connections
    if (bind(serverSocket, (sockaddr*)&addr, sizeof(addr)) < 0) {
         close(serverSocket);
        throw runtime_error("bind failed");
    }

    if (listen(serverSocket, 5) < 0) {
        throw runtime_error("listen failed");
    }
}
// Accepts a client connection and returns the client's socket descriptor
int Server::acceptClient() {
    sockaddr_in client{};
    socklen_t len = sizeof(client);
    
    int clientSocket = accept(serverSocket, (sockaddr*)&client, &len);
    // If accepting the client connection fails, throw an exception
    if (clientSocket < 0) {
        throw runtime_error("accept failed");
    }
    return clientSocket;
}

// Stops the server by closing the server socket
void Server::stop() {
    if (serverSocket != -1) {
        close(serverSocket);
        serverSocket = -1;
    }
}

// Getter for the server socket descriptor
int Server::getSocketDescriptor(){
   return serverSocket;
};

// Main loop to handle client connections and execute commands
void Server::clientsLoop(map<string, ICommand*>& commands) {
    while (true) {
        int clientSocket = -1;
        try {
            // Accept a client connection and create a SocketIO object for communication
            clientSocket = acceptClient();
            SocketIO io(clientSocket);
            App app(commands, &io);
            // Run the application loop for the connected client
            app.run();
            close(clientSocket);
        } catch (...) {
            if (clientSocket != -1) {
                close(clientSocket);
            }
        }
    }
}



