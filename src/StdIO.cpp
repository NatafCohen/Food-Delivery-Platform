#include "StdIO.h"

// Reads a full line from standard input (console)
string StdIO::read() {
    string line;
    getline(cin, line);
    return line;
}
// Writes text to standard output (console)
void StdIO::write(string text) {
    cout << text;
}
void StdIO::writeStatus(const IStatusCode& status) {}

// Checks whether the input stream is in a failed state
bool StdIO::failed() {
        return cin.fail();
    }
// Clears the error state of the input stream
void StdIO::cleared() {
        cin.clear();
    }
