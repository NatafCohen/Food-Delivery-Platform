#include "SocketIO.h"

// Constructor that initializes the SocketIO object with a socket descriptor
SocketIO::SocketIO(int sock) {
    this->sock = sock;
}

// Reads data from the socket and returns it as a string
string SocketIO::read() {
    char buffer[4096];
    int expected_data_len = sizeof(buffer);
    int read_bytes = recv(sock, buffer, expected_data_len, 0);
    if (read_bytes <= 0) {
        hasFailed = true;
        return "";
    }
    return string(buffer, read_bytes);
}

// Writes a string to the socket
void SocketIO::write(string text) {
    int sent_bytes = send(sock, text.c_str(), text.length(), 0);
    if (sent_bytes < 0) {
        hasFailed = true;
    }
}

// Writes a status code to the socket
void SocketIO::writeStatus(const IStatusCode& status) {
    this->write(status.toString());
}

// Checks if the last read/write operation failed
bool SocketIO::failed() {
    return hasFailed;
}

// Clears the failure flag/state of the SocketIO object
void SocketIO::cleared() {
    hasFailed = false;
}