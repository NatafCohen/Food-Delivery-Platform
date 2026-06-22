#ifndef FILEDATAMANAGER_H
#define FILEDATAMANAGER_H
#include <string>
#include <set>
#include "User.h"
#include "HelpFunction.h"
#include "IDataManager.h"
using namespace std;

// Data manager implementation that stores user-product data
class FileDataManager : public IDataManager {
private:
    string fileName;
    map<int, User*> users;
public:
    FileDataManager(string file);
    void save(int userId, set<int> products) override;
    void addToMemory(int userId, int productId);
    User* getUser(int userId) override;
    const map<int, User*>& getUsers() override;
    string& getFileName();
    void load() override;
    void deleteData() override;
};
#endif