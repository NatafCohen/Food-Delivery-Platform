#ifndef IDATAMANAGER_H  
#define IDATAMANAGER_H
#include <set>
#include "User.h"
#include <map>
using namespace std;

// Interface for data management layer.
// Responsible for saving, loading, and retrieving user data.
class IDataManager {
public:
    virtual void save(int userId, set<int> products) = 0;
    virtual void load() = 0;
    virtual void deleteData() = 0;
    virtual User* getUser(int userId) = 0;
    virtual const map<int, User*>& getUsers() = 0;
};

#endif