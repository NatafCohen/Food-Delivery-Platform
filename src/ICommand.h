#ifndef ICOMMAND_H  
#define ICOMMAND_H
#include "IO.h"
#include "HelpFunction.h"
#include <string>
using namespace std;


// Interface for all command types in the system.
// Each command must implement execution logic and syntax display.
class ICommand {
public:
    virtual void execute(string input, IO* io) = 0;
    virtual string getSyntax() = 0;
};

#endif