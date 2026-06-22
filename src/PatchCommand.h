#ifndef PATCHCOMMAND_H
#define PATCHCOMMAND_H

#include "BaseCommand.h"
#include "StatusCode.h"
#include <string>

// Command responsible for updating an existing user's watched product list
class PatchCommand : public BaseCommand {
public:
    PatchCommand(IDataManager* dataManager);
    virtual void execute(std::string input, IO* io) override;
    virtual string getSyntax() override;
};

#endif