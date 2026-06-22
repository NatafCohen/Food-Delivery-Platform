#include <string>
#include <map>
#include <unistd.h>
#include "Server.h"
#include "FileDataManager.h"
#include "ICommand.h"
#include "PostCommand.h"
#include "GetCommand.h"
#include "DeleteCommand.h"
#include "HelpCommand.h"
#include "PatchCommand.h"
#include "GetAlgo.h"
#include "HelpFunction.h"

using namespace std;

// Helper function to create and return a map of command names to their corresponding command objects
map<string, ICommand*> getCommands(IDataManager* dataManager, IAlgo* algo) {
    map<string, ICommand*> commands;
    commands["post"] = new PostCommand(dataManager);
    commands["get"] = new GetCommand(dataManager, algo);
    commands["help"] = new HelpCommand(commands);
    commands["delete"] = new DeleteCommand(dataManager);
    commands["patch"] = new PatchCommand(dataManager);
    return commands;
}

int main(int argc, char* argv[]) {
    // Validate command-line arguments and start the server
    if (argc < 2) {
        cerr << "missing port number" << endl;
        return 1;
    }
    int port = validatePort(argv[1]);
    Server server(port);
    server.start(); 
    FileDataManager dataManager("data.txt");
    GetAlgo algo;
    // Map that holds all available commands in the system
    map<string, ICommand*> commands = getCommands(&dataManager, &algo);
    // Start the main loop to handle client connections and execute commands
    server.clientsLoop(commands);
    for (auto const& [name, cmd] : commands) {
                delete cmd;
            }
    server.stop();
    return 0;
}