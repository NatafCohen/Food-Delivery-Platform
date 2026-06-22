#include <sstream>
#include <vector>
#include <iostream>
#include "DeleteCommand.h"
#include <string>
#include <algorithm>
using namespace std;
using namespace Status;


// Constructor that initializes the command with a pointer to the data manager
DeleteCommand::DeleteCommand(IDataManager* dataManager) : BaseCommand(dataManager) {}


void DeleteCommand::execute(string input, IO* io) {
    // Create a stream for parsing the command input
    stringstream ss(input);
    int userId;
    if (!parseAndValidateUserId(input, userId, ss, io)) {
        return;
    }
    // Check if the user exists in the system
    User* user = dataManager->getUser(userId);
    if (user==nullptr) {
        io->writeStatus(NOT_FOUND);
        return;
    }

    // Store product IDs in a set to avoid duplicates
    vector<int> productList;
    if (!DeleteparseProductList(ss, productList, io)) {
        return;
    }

    // If one or more of the poductId's is not in the user's watch list then we return
    if (!canDeleteAll(user, productList)) {
        io->writeStatus(NOT_FOUND);
        return;
    }

    // Delete products
    deleteProducts(user, productList);
    io->writeStatus(NO_CONTENT);
}

// return the syntax of the command
string DeleteCommand::getSyntax(){
     return ("DELETE, arguments: [userid] [productid1] [productid2] ...\n");
}

// If one or more of the poductId's is not in the user's watch list then we return false
bool DeleteCommand::canDeleteAll(User* user, const vector<int>& productList) {
    for (int productId : productList) {
        if (count(productList.begin(), productList.end(), productId) > 1) {
            return false;
        }
        if (!user->hasWatched(productId)) return false;
    }
    return true;
}

// Deletes the specified products from the user's watch list
void DeleteCommand::deleteProducts(User* user, const vector<int>& productList) {
    for (int productId : productList) {
        user->removeProduct(productId);
    }
    dataManager->deleteData();
}

bool DeleteCommand::DeleteparseProductList(stringstream& ss, vector<int>& productList, IO* io){
int productId;
    while (ss >> productId) {
        productList.push_back(productId);
    }
    // If parsing stopped before reaching the end of the stream, the input contains invalid characters and return false
    if (!ss.eof()) {
        io->writeStatus(BAD_REQUEST);
        return false;
    }
    // return true only if at least one valid product ID was provided
    if (productList.empty()) {
        io->writeStatus(BAD_REQUEST);
        return false;
    }
    return true;
}