#include "FileDataManager.h"
#include <fstream>
#include <sstream>
using namespace std;

// Constructor that initializes the file name and loads existing data from the file into memory
FileDataManager::FileDataManager(string file) {
    fileName = file;
    load();
}

// Adds a single product to a user's watched product list in memory.
// If the user does not already exist, a new User object is created.
void FileDataManager::addToMemory(int userId, int productId) {
    User* user = getUser(userId);
    // Create a new user if the user does not exist
    if (user == nullptr) {
        user = new User(userId);
        users[userId] = user;
    }
    user->addProduct(productId);
}

// Saves a set of products for a specific user.
// The data is appended to the file and also updated in memory.
void FileDataManager::save(int userId, set<int> products) {
    // Open the file in append mode
    ofstream file(fileName, ios::app);
    // Stop if the file could not be opened
    if (!file.is_open()) return;
    // Write the user ID first
    file << userId;
    // Write all product IDs to the file and update the in-memory structure
    for (int p : products) {
        file << " " << p;
        addToMemory(userId, p);
    }
    // Move to the next line after saving the user's data
    file <<endl;
    file.close();
}

// Returns a pointer to the User object that matches the given user ID.
// Returns nullptr if the user does not exist.
User* FileDataManager::getUser(int userId) {
    auto user = users.find(userId);
    if (user != users.end()) {
        return user->second;
    }
    return nullptr;
}

// Returns a reference to the map of User pointers
const map<int, User*>& FileDataManager::getUsers() {
    return users;
}

// Returns a reference to the file name string
string& FileDataManager::getFileName() {
    return fileName;
}

// Loads all user-product data from the file into memory
void FileDataManager::load() {
    ifstream file(fileName);
    // If the file does not exist or cannot be opened, stop loading
    if (!file.is_open()) { 
        return; 
    }
    string line;
    // Read the file line by line
    while (getline(file, line)) {
        stringstream ss(line);
        int productId, userId;
        // Read the user ID at the beginning of the line
        ss >> userId;
        while (ss >> productId) {
            // Store each product in memory
            addToMemory(userId, productId);
        }
    }
    file.close();
}

// writing the file again without the deleted products
void FileDataManager::deleteData() {
    ofstream outFile(fileName, ios::trunc); 
    if (!outFile.is_open()) {
        return;
    }
    for (auto const& [id, user] : users) {
        outFile << user->getId();
        for (int pId : user->getWatched()) {
            outFile << " " << pId;
        }
        outFile << endl;
    }
    outFile.close();
}