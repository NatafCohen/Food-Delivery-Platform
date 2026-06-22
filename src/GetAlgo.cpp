#include "GetAlgo.h"
#include <algorithm>
using namespace std;


// Calculates similarity weights between the target user and all other users.
// The weight represents how many products they have in common.
map<int, int> GetAlgo::calculateWeights(User* targetUser, const map<int, User*>& allUsers) {
    map<int, int> weights;
    const set<int>& targetWatched = targetUser->getWatched();
    // Iterate over all users in the system
    for (auto const& [userId, user] : allUsers) {
        // Skip comparing the user with themselves
        if (userId == targetUser->getId()) continue;
        // Count how many watched products overlap with the target user
        int Count = 0;
        for (int product : user->getWatched()) {
            if (targetWatched.count(product)) {
                Count++;
            }
        }
        // Store similarity score for this user
        weights[user->getId()] = Count;
    }
    return weights;
}


// Calculates recommendation scores for products based on similar users
map<int, int> GetAlgo::calculateProductScores(int targetProductId, User* targetUser, const map<int, int>& userWeights, IDataManager* dataManager) {
    map<int, int> scores;
    // Iterate over users weighted by similarity
    for (auto const& [id, weight] : userWeights) {
        User* other = dataManager->getUser(id);
        // Update product scores based on this user's weight
        updateProductScores(targetUser, targetProductId, other, weight, scores);
    }
    return scores;
}


// Updates product scores using another user's watched products
void GetAlgo::updateProductScores(User* targetUser, int targetProductId, User* other, int weight, map<int, int>& scores) {
    // Only consider users who have watched the target product
    if (other->hasWatched(targetProductId)) {
        for (int p : other->getWatched()) {
            // Exclude the target product and already-watched products
            if (p != targetProductId && !targetUser->hasWatched(p)) {
                scores[p] += weight;
            }
        }
    }
}


// Returns top recommended products for a user based on a given product
vector<int> GetAlgo::getRecommendations(int targetUserId, int targetProductId, IDataManager* dataManager) {
    vector<int> Recommendations;
    // if the user doesn't exist we return an empty vector
    User* targetUser = dataManager->getUser(targetUserId);
    if (targetUser == nullptr) return Recommendations;
    // calculating the weights and product scores
    map<int, int> userWeights = calculateWeights(targetUser, dataManager->getUsers());
    map<int, int> productScores = calculateProductScores(targetProductId, targetUser, userWeights, dataManager);
    return getTopScoredProducts(productScores, Recommendations);
}

// Selects the top 10 highest scored products
vector<int> GetAlgo::getTopScoredProducts(const map<int, int>& productScores,vector<int> Recommendations) {
    // Convert map into vector for sorting
    vector<pair<int, int>> rankedItems(productScores.begin(), productScores.end());
    sort(rankedItems.begin(), rankedItems.end(), [](const pair<int, int>& a, const pair<int, int>& b) {
        // sorting in descending order of product scores and ascending order of id if the scores are equal
        if (a.second != b.second) {
            return a.second > b.second;
        }
        return a.first < b.first;
    });
    // recommending on up to 10 products
    for (size_t i = 0; i < min((size_t)10, rankedItems.size()); i++) {
        Recommendations.push_back(rankedItems[i].first);
    }
    return Recommendations;
}