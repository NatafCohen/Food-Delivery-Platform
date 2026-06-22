#include <string>
#include <map>
#include "FileDataManager.h"
#include "ICommand.h"
#include "PostCommand.h"
#include "GetCommand.h"
#include "DeleteCommand.h"
#include "App.h"
#include "HelpCommand.h"
#include "PatchCommand.h"
#include "StdIO.h"
#include "GetAlgo.h"
using namespace std;

// Main function: initializes the system components, registers commands, and starts the application loop
int main() {
    // Standard IO implementation 
    StdIO stdIO;
    GetAlgo algo;
    // Data manager that loads/saves data from/to file
    FileDataManager dataManager("data.txt");
    // Map that holds all available commands in the system
    map<string, ICommand*> commands;
    commands["post"] = new PostCommand(&dataManager);
    commands["get"] = new GetCommand(&dataManager, &algo);
    commands["help"] = new HelpCommand(commands);
    commands["delete"] = new DeleteCommand(&dataManager);
    commands["patch"] = new PatchCommand(&dataManager);
    // Create application instance with commands and IO system
    App app(commands, &stdIO);
    app.run();
    // Clean up dynamically allocated command objects
    for (auto const& [name, cmd] : commands) {
        delete cmd;
    }
    return 0;
}