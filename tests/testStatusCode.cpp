#include <gtest/gtest.h>
#include <sys/socket.h>
#include <netinet/in.h>
#include <arpa/inet.h>
#include <unistd.h>
#include <string>
#include <thread>
#include "Server.h"
#include "GetCommand.h"
#include "PostCommand.h" 
#include "PatchCommand.h"
#include "DeleteCommand.h"
#include "FileDataManager.h"
#include "GetAlgo.h"
using namespace std;

// MockIO class to simulate IO behavior for testing purposes
class StatusCodeMockIO : public IO {
    private:
        string buffer;
        bool hasFailed = false;
    public:
        // Simulates reading from an input source by returning the current buffer content and clearing it
        string read() override {
            string temp = buffer;
            buffer = "";
            return temp;
        }
        // Simulates writing to an output by appending the text to the buffer
        void write(string text) override {
            buffer += text;
        }
        // Simulates writing a status code by appending its string representation to the buffer
        void writeStatus(const IStatusCode& status) override {
            buffer += status.toString() ; 
        }
        // Simulates a failure state for testing purposes
        bool failed() override {
            return hasFailed;
        }
        // Clears the failure state and resets the buffer
        void cleared() override {
            hasFailed = false;
            buffer = "";
        }
};

// Test for server status code tests
class ServerStatusTest : public ::testing::Test {
protected:
    string testFile = "status_test.txt";
    FileDataManager* dataManager;
    GetAlgo algo;

    // Set up a new FileDataManager before each test and ensure the test file is clean
    void SetUp() override {
        remove(testFile.c_str());
        dataManager = new FileDataManager(testFile);
    }

    // Clean up dynamically allocated resources after each test
    void TearDown() override {
        delete dataManager;
        remove(testFile.c_str());
    }
};

// Test 1: Valid POST returns "201 Created\n"
TEST_F(ServerStatusTest, Returns201OnValidPost) {
    StatusCodeMockIO io;
    PostCommand postCmd(dataManager);
    postCmd.execute("1 100 200", &io);
    EXPECT_EQ(io.read(), "201 Created\n");
}

// Test 2: Valid PATCH and DELETE return "204 No Content\n"
TEST_F(ServerStatusTest, Returns204OnValidPatchAndDelete) {
    StatusCodeMockIO io;
    PostCommand postCmd(dataManager);
    postCmd.execute("1 100", &io);
    EXPECT_EQ(io.read(), "201 Created\n");

    PatchCommand patchCmd(dataManager);
    patchCmd.execute("1 200", &io);
    EXPECT_EQ(io.read(), "204 No Content\n");

    DeleteCommand deleteCmd(dataManager);
    deleteCmd.execute("1 100", &io);
    EXPECT_EQ(io.read(), "204 No Content\n");
}

// Test 3: Valid GET returns "200 Ok\n\n" followed by data
TEST_F(ServerStatusTest, Returns200OnValidGet) {
    StatusCodeMockIO io;
    PostCommand postCmd(dataManager);
    //Create user 1
    postCmd.execute("1 100", &io);
    EXPECT_EQ(io.read(), "201 Created\n");

    //Update user 1 using PATCH (as requested)
    PatchCommand patchCmd(dataManager);
    patchCmd.execute("1 201", &io);
    EXPECT_EQ(io.read(), "204 No Content\n");

    //Setup another user to allow the recommendation engine to find a match
    postCmd.execute("2 100 202", &io);
    EXPECT_EQ(io.read(), "201 Created\n");

    //Request recommendation for user 1 based on product 100
    // According to requirements, GET returns "200 Ok" followed by TWO newlines
    GetCommand getCmd(dataManager, &algo);
    getCmd.execute("1 100", &io);

    //Check that the response starts with "200 Ok\n\n"
    string response = io.read();
    string expectedStatus = "200 Ok\n\n";
    EXPECT_EQ(response.substr(0, expectedStatus.length()), expectedStatus);
}

// Test 4: Logical errors return "404 Not Found\n"
TEST_F(ServerStatusTest, Returns404OnLogicalError) {
    // Attempting to PATCH a user that does not exist
    StatusCodeMockIO io;
    PatchCommand patchCmd(dataManager);
    patchCmd.execute("999 100", &io);
    EXPECT_EQ(io.read(), "404 Not Found\n");

    // Attempting to POST a user that already exists
    PostCommand postCmd(dataManager);
    postCmd.execute("1 100", &io);
    EXPECT_EQ(io.read(), "201 Created\n");
    postCmd.execute("1 200", &io);
    EXPECT_EQ(io.read(), "404 Not Found\n");
}

// Test 5: Syntax errors return "400 Bad Request\n"
TEST_F(ServerStatusTest, Returns400OnSyntaxError) {
    StatusCodeMockIO io;
    // Non-numeric user ID
    PostCommand postCmd(dataManager);
    postCmd.execute("goo 1 100", &io);
    EXPECT_EQ(io.read(), "400 Bad Request\n");

    // Missing arguments
    postCmd.execute(" ", &io);
    EXPECT_EQ(io.read(), "400 Bad Request\n");
    
    // Tab characters instead of spaces
    postCmd.execute("1\t100\n", &io);
    EXPECT_EQ(io.read(), "400 Bad Request\n");
}