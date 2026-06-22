#ifndef POSTCOMMAND_H
#define POSTCOMMAND_H
#include "IDataManager.h"
#include "BaseCommand.h"
#include "IO.h"

using namespace std;

// Command responsible for adding products
// to a specific user's watched product list
class PostCommand : public BaseCommand {
public:
    const IDataManager* getDM();
    PostCommand(IDataManager* dataManager);
    void execute(string input, IO* io) override;
    string getSyntax() override;
};

#endif