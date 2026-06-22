#ifndef APP_H
#define APP_H
#include <string>
#include <map>
#include "IDataManager.h"
#include "ICommand.h"
#include "PostCommand.h"
#include "StdIO.h"
#include "IO.h"
using namespace std;

// Main application class responsible for executing commands and handling user interaction
class App {
    private:
        map<string, ICommand*> commands;
        IO* io;
    public:
        App(map<string, ICommand*> cmds, IO* io);
        void run();
};

#endif