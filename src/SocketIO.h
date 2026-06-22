#ifndef SOCKETIO_H
#define SOCKETIO_H
#include "IO.h"
#include <sys/socket.h>
#include <iostream>
#include <vector>
#include <string>
#include "SocketIO.h"

// Implementation of IO interface that works with socket
class SocketIO : public IO {
private:
    int sock;
    bool hasFailed = false;
public:
    SocketIO(int sock);
    string read() override;
    void write(string text) override;
    void writeStatus(const IStatusCode& status) override;
    bool failed() override;
    void cleared() override;
};

#endif