#include "BaseCommand.h"
#include "StatusCode.h"
#include <sstream>
using namespace Status;

bool BaseCommand::parseAndValidateUserId(const string& input, int& userId, stringstream& ss, IO* io) {
    // Reject input containing tab characters
    // (input is expected to be separated only by spaces)
    if (input.find('\t') != string::npos) {
        io->writeStatus(BAD_REQUEST);
        return false;
    }
    // Try reading the user ID
    // If the first value is not a valid integer, return false
    if (!(ss >> userId)) {
        io->writeStatus(BAD_REQUEST);
        return false;
    }

    return true;
}

bool BaseCommand::parseProductList(stringstream& ss, set<int>& productList, IO* io) {
    int productId;
    // Read all integers as product IDs
    while (ss >> productId) {
        productList.insert(productId);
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