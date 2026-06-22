#include "GetCommand.h"
#include <iostream>
#include <sstream>
#include <vector>
using namespace std;
using namespace Status;

// Constructor that initializes the command with a pointer to the shared DataManager 
GetCommand::GetCommand(IDataManager* dataManager, IAlgo* algo) : BaseCommand(dataManager) {
    this->algo = algo;
}

// Executes the get command:
// Parses input, validates it, runs the recommendation algorithm,
// and prints the results
void GetCommand::execute(string input, IO* io) {
    // Create a stream for parsing the command input
    stringstream ss(input);
    int userId, productId;
    if (!parseAndValidateUserId(input, userId, ss, io)) {
        return;
    }
    // Check if the user exists in the system
    User* user = dataManager->getUser(userId);
    if (user==nullptr) {
        io->writeStatus(NOT_FOUND);
        return;
    }
    if (!parseProduct(ss, productId, io)) {
        return;
    }
    // Get recommendations from the algorithm
    vector<int> recommendations = algo->getRecommendations(userId, productId, dataManager);
    // Print the response header
    stringstream responseStream;
    responseStream << OK.toString();
    // if there are no recommendations - return
    if (recommendations.empty()) {
        io->writeStatus(OK);
        return;
    }
    // printing the recommendations
    print(recommendations, responseStream);
    io->write(responseStream.str());
}

// prints the syntax of the command
string GetCommand::getSyntax(){
    return("GET, arguments: [userid] [productid]\n");
}

bool GetCommand::parseProduct(stringstream& ss, int& productId, IO* io) {
    // Read product ID (second argument)
    if (!(ss >> productId)) {
        io->writeStatus(BAD_REQUEST);
        return false;
    }

    // If there is any additional input, the command is invalid
    // (only two arguments are allowed
    string extra;
    if (ss >> extra) {
        io->writeStatus(BAD_REQUEST);
        return false;
    }
    return true;
}