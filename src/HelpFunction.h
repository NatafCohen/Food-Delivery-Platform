#ifndef HELPFUNCTION_H
#define HELPFUNCTION_H
#include <string>
#include <iostream>
#include <algorithm>
#include <cctype>
#include "IO.h"
using namespace std;

bool isNumber(const string& s);
string toLowerCase(const string& input);
int validatePort(char* portArg);

// Generic print function for outputting a collection to the IO stream in a space-separated format
template <typename T>
void print(const T& collection, ostream& os) {
    // Iterator for traversing the collection
    auto it = collection.begin();
    // Print first element without leading space
    if (it != collection.end()) {
        os << to_string(*it);
        ++it;
    }
    // Print remaining elements with spacing between them
    for (; it != collection.end(); ++it) {
        os << " ";
        os << to_string(*it);
    }
    // End output with a newline
    os << "\n";
}

#endif