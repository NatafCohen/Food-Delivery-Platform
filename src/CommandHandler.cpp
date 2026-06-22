
#include <map>
#include <string>
#include <iostream>
#include <sstream>
#include "ICommand.h"
#include "IO.h"
#include "ParsedCommand.h"
#include "StatusCode.h"
#include "CommandHandler.h"
using namespace Status;
using namespace std;


CommandHandler::CommandHandler(map<string, ICommand*>& cmds) : commands(cmds) {}

//Handle the execution of a parsed command:
void CommandHandler::handle(const ParsedCommand& parsed, IO* io) {
    // If the command is invalid return a "400 Bad Request" status
    if (!parsed.isValid){
        io->writeStatus(BAD_REQUEST);
        return;
    }   
// If the command name is not recognized, return a "400 Bad Request" status
    if (commands.count(parsed.name)) {
        try {
            // Execute the command and clear any failure state after successful execution
            commands[parsed.name]->execute(parsed.arguments, io);
              io->cleared(); // Clear any failure state after successful execution
              return;
        }
        catch (...) {
            return; 
        }
    } else {
        io->writeStatus(BAD_REQUEST);
        return;
    }
  
}


