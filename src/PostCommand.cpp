#include <sstream>
#include <set>
#include <iostream>
#include "PostCommand.h"
#include <string>
#include "IStatusCode.h"
#include "StatusCode.h"
using namespace std;
using namespace Status;


// Constructor that initializes the command with a pointer to the data manager
PostCommand::PostCommand(IDataManager* dataManager) : BaseCommand(dataManager) {}
// Executes the "post" command:
// Parses the input string and adds all given product IDs
// to the specified user's watched product list
void PostCommand::execute(string input, IO* io) { 
    // Create a stream for parsing the command input
    stringstream ss(input);
    int userId;
    
    if (!parseAndValidateUserId(input, userId, ss, io)) {
        return;
    }
    // Store product IDs in a set to avoid duplicates
    set<int> productList;
    if (!parseProductList(ss, productList, io)) {
        return;
    }
    // Check if user already exists
    // Post is only for creating NEW users
    if (dataManager->getUser(userId) != nullptr) {
        io->writeStatus(NOT_FOUND);
        return;
    }
    io->writeStatus(CREATED);
    dataManager->save(userId, productList);
}
// prints the syntax of the command
string PostCommand::getSyntax(){
    return ("POST, arguments: [userid] [productid1] [productid2] ...\n");
}