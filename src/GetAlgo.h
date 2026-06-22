#ifndef GETALGO_H
#define GETALGO_H
#include <vector>
#include <map>
#include <set>
#include "IDataManager.h"
#include "User.h"
#include "IAlgo.h"
using namespace std;

// Recommendation engine that calculates product suggestions
// based on similarity between users and shared watch history
class GetAlgo : public IAlgo {
    private:
        map<int, int> calculateWeights(User* targetUser, const map<int, User*>& allUsers);
        map<int, int> calculateProductScores(int targetProductId, User* targetUser, const map<int, int>& userWeights, IDataManager* dataManager);
        void updateProductScores(User* targetUser, int targetProductId, User* other, int weight, map<int, int>& scores);
        vector<int> getTopScoredProducts(const map<int, int>& productScores,vector<int> Recommendations);
    public:
        vector<int> getRecommendations(int targetUserId, int targetProductId, IDataManager* dataManager) override;
};

#endif