#include "HelpCommand.h"
#include <sstream>
#include <set>
#include <iostream>
using namespace std;
using namespace Status;

// Constructor to initialize the command with a reference to all available commands in the system
HelpCommand::HelpCommand(map<string, ICommand*>& commands): allCommands(commands) {};
// Getter for the commands map
map<string, ICommand*>& HelpCommand::getCommands() {
    return allCommands;
}
// checks if the input is valid (no extra input after "help") and prints syntax of every command in alphabetic order.
void HelpCommand::execute(string input, IO* io){
    stringstream ss(input);
    string extra;
    // If there is any additional input after "help", the command is considered invalid
    if (ss >> extra){
        io->writeStatus(BAD_REQUEST);
        return;
    }
    stringstream responseStream;
    for (auto const& [cmdName, cmd] : allCommands) {
        // Skip printing help
        if (cmdName == "help"){
            continue;
        }
        responseStream << allCommands[cmdName]->getSyntax();
    }
    // at the end, print help command syntax itself
    responseStream << this->getSyntax();
    io->write(responseStream.str());
    return;}

// prints the syntax of the command
string HelpCommand::getSyntax(){
    return ("help\n");
}

