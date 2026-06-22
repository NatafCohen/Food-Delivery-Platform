#ifndef STDIO_H
#define STDIO_H
#include "IO.h"
#include "IStatusCode.h"
#include <iostream>
#include <vector>
#include <string>

// Implementation of IO interface that works with standard console input/output
class StdIO : public IO {
public:
    string read() override;
    void write(string text) override;
    void writeStatus(const IStatusCode& status) override;
    bool failed() override;
    void cleared() override;
};

#endif