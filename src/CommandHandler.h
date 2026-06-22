#ifndef COMMANDHANDLER_H
#define COMMANDHANDLER_H

#include <map>
#include <string>
#include <string>
#include <iostream>
#include "ICommand.h"
#include "IO.h"
#include "ParsedCommand.h"
#include "StatusCode.h"
using namespace std;
// CommandHandler class responsible for executing the appropriate command based on the parsed input
class CommandHandler {
private:
    map<string, ICommand*>& commands;

public:
    CommandHandler(map<string, ICommand*>& cmds);

    void handle(const ParsedCommand& parsed, IO* io);
};

#endif