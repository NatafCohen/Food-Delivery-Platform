#include <string>
#include <algorithm>
#include <iostream>
using namespace std;

//Helper function to check if a string represents a valid number
bool isNumber(const string& s) {
    if (s.empty()) return false;
    for (char const &ch : s) {
        if (isdigit(ch) == 0) return false;
    }
    return true;  
}

// Helper function to convert a string to lowercase
string toLowerCase(const string& input) {
    string result = input;
    transform(result.begin(), result.end(), result.begin(),
              [](unsigned char c) {
                  return tolower(c);
              });
    return result;
}

// Helper function to validate and convert a port number from a string argument
int validatePort(char* portArg) {
    if (!isNumber(portArg)) {
        cerr << "port must be a number" << endl;
        exit(1); 
    }
    int port = stoi(portArg);
    if (port < 1024 || port > 49151) {
        cerr << "invalid port" << endl;
        exit(1);
    }
    return port;
}

