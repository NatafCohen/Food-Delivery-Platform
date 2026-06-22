#ifndef PARSEDCOMMAND_H
#define PARSEDCOMMAND_H

#include <string>
using namespace std;
// Struct to represent a parsed command
struct ParsedCommand {
    string name;
    string arguments;
    bool isValid = false;
};

#endif