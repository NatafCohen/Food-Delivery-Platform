#include <string>
#include <sstream>
#include "ParsedCommand.h"
#include "CommandParser.h"
using namespace std;

// Parses the input string into a structured ParsedCommand object
ParsedCommand CommandParser::parse(const string& input) {
    ParsedCommand parsed;
    // If the input is empty, return an invalid ParsedCommand
    if (input.empty()) {
        return parsed;
    }

    stringstream ss(input);
    string cmdName;
    // Read the command name (first word) and convert it to lowercase for case-insensitive matching
    if (ss >> cmdName) {
        parsed.name = toLowerCase(cmdName);
        
        getline(ss, parsed.arguments);
        parsed.isValid = true;
    }

    return parsed;
}


