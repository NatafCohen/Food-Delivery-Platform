#include <iostream>
#include <string>
#include <map>
#include <sstream>
#include "App.h"
#include "HelpFunction.h"
#include "CommandParser.h"
#include "CommandHandler.h"

using namespace std;

// Constructor that initializes the application with the available commands and the IO object
App::App(map<string, ICommand*> cmds, IO* io) {
    this->commands = cmds;
    this->io = io;
}
// Constructor that initializes the application with the available commands and the IO object
void App::run() {
    CommandHandler handler(commands);
    string line;
    while (true) {
        // Read a full line from the input source
        string line = io->read();
        // If reading failed, clear the IO state and continue running
        if (io->failed()) {
            io->cleared(); 
        }
        // Ignore empty input lines
        if (line.empty()) continue;
        // 2. Parse
        ParsedCommand parsed = CommandParser::parse(line);
        // 3. Execute
        handler.handle(parsed, io);
    }
}