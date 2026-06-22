#include <sstream>
#include <set>
#include <iostream>
#include "PatchCommand.h"
#include <string>
using namespace std;
using namespace Status;

// Constructor that initializes the command with a pointer to the data manager
PatchCommand::PatchCommand(IDataManager* dataManager) : BaseCommand(dataManager) {}

// Executes the "PATCH" command:
// Updates an existing user's watched product list.
void PatchCommand::execute(string input, IO* io) {
    // Create a stream for parsing the command input
    stringstream ss(input);
    int userId;
    if (!parseAndValidateUserId(input, userId, ss, io)) {
        return;
    }
    // The command is valid ONLY if the user already exists
    if (dataManager->getUser(userId) == nullptr) {
        io->writeStatus(NOT_FOUND);
        return;
    }
    // Store product IDs in a set to avoid duplicates
    set<int> productList;
    if (!parseProductList(ss, productList, io)) {
        return;
    }
    // Update the existing user's data
    dataManager->save(userId, productList);
    io->writeStatus(NO_CONTENT);
}

// Prints the syntax of the command
string PatchCommand::getSyntax() {
    return ("PATCH, arguments: [userid] [productid1] [productid2] ...\n");
}