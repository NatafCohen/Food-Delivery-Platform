#ifndef I_STATUS_CODE_H
#define I_STATUS_CODE_H
#include <string>
using namespace std;

// Interface for status codes used in the application to represent the result of command execution
class IStatusCode {
public:
    virtual string toString() const = 0;
};

#endif