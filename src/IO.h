#ifndef IO_H
#define IO_H
#include <string>
#include <vector>
#include "IStatusCode.h"
using namespace std;

// Interface for input/output operations.
// Allows the system to work with different IO implementations
class IO {
public:
    virtual string read() = 0;
    virtual void write(string text) = 0;
    virtual void writeStatus(const IStatusCode& code) = 0;
    virtual bool failed() = 0;
    virtual void cleared() = 0;
};

#endif