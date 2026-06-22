#ifndef COMMANDPARSER_H
#define COMMANDPARSER_H

#include <string>
#include "HelpFunction.h"
#include "ParsedCommand.h"
// CommandParser class responsible for parsing input strings into structured ParsedCommand objects
class CommandParser {
public:
    static ParsedCommand parse(const std::string& input);
};

#endif