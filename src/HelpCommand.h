#ifndef HELPCOMMAND_H
#define HELPCOMMAND_H
#include "ICommand.h"
#include "IO.h"
#include "StatusCode.h"
#include <map>
using namespace std;

// Command that prints information about all available commands
class HelpCommand : public ICommand {
private:
    map<string, ICommand*>& allCommands;
public:
    HelpCommand(map<string, ICommand*>& commands);
    map<string, ICommand*>& getCommands();
    void execute(string input, IO* io) override;
    string getSyntax() override;
};

#endif