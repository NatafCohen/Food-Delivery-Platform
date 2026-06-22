#ifndef IALGO_H
#define IALGO_H
#include <vector>
#include "IDataManager.h"

using namespace std;
// Interface for recommendation algorithms
class IAlgo {
public:
    virtual vector<int> getRecommendations(int targetUserId, int targetProductId, IDataManager* dataManager) = 0;
};

#endif