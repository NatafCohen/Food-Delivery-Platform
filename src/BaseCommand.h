#ifndef BASECOMMAND_H
#define BASECOMMAND_H
#include "ICommand.h"
#include "IDataManager.h"
#include "HelpFunction.h"

// Base class for all command classes.
// Implements the ICommand interface and provides shared access to the system's DataManager.
class BaseCommand : public ICommand {
protected:
    IDataManager* dataManager;
    bool parseAndValidateUserId(const string& input, int& userId, stringstream& ss, IO* io);
    bool parseProductList(stringstream& ss, set<int>& productList, IO* io);
public:
    BaseCommand(IDataManager* dm) : dataManager(dm) {}
    const IDataManager* getDM() { 
        return dataManager; 
    }
};

#endif