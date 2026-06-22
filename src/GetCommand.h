#ifndef GETCOMMEND_H
#define GETCOMMEND_H
#include "IDataManager.h"
#include "BaseCommand.h"
#include "StatusCode.h"
#include "IO.h"
#include "IAlgo.h"
using namespace std;

// Command responsible for generating product recommendations for a specific user based on the recommendation algorithm
class GetCommand : public BaseCommand {
private:
    IAlgo* algo;
    bool parseProduct(stringstream& ss, int& productId, IO* io);
public:
    const IDataManager* getDM();
    GetCommand(IDataManager* dataManager, IAlgo* algo);
    void execute(string input, IO* io) override;
    string getSyntax() override;
};

#endif