#ifndef USER_H
#define USER_H
#include <set>
#include <string>
#include "HelpFunction.h"
using namespace std;

// Represents a user in the system.
// Each user has a unique ID and a set of products they have watched.
class User{
private:
    int id;
    set<int> watched;
public:
    User(int userId);
    int getId();
    const set<int>& getWatched();
    void addProduct(int productId);
    void removeProduct(int productId);
    bool hasWatched(int productId);
};

#endif