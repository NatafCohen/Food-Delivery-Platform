#ifndef DELETECOMMAND_H
#define DELETECOMMAND_H
#include "IDataManager.h"
#include "BaseCommand.h"
#include "IO.h"
#include "StatusCode.h"


using namespace std;

// Command responsible for deleting products from a specific user's watched product list
class DeleteCommand : public BaseCommand {
public:
    const IDataManager* getDM();
    DeleteCommand(IDataManager* dataManager);
    void execute(string input, IO* io) override;
    string getSyntax() override;
    bool canDeleteAll(User* user, const vector<int>& productList);
    void deleteProducts(User* user, const vector<int>& productList);
    bool DeleteparseProductList(stringstream& ss, vector<int>& productList, IO* io);
};

#endif