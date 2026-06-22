#include <gtest/gtest.h>
#include <fstream>
#include <string>
#include "FileDataManager.h"
#include "IDataManager.h"
#include "PostCommand.h"
#include "PatchCommand.h"
#include "GetCommand.h"
#include "DeleteCommand.h"
#include "HelpCommand.h"
#include "StdIO.h"
#include "SocketIO.h"
#include "IO.h"
#include "GetAlgo.h"
using namespace std;

// MockIO class to simulate IO behavior for testing purposes
class MockIO : public IO {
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
            buffer+=text;
        }
        // Ignores the status code writing in this implementation
        void writeStatus(const IStatusCode& status) override {
            return;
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

// Test fixture for HelpCommand tests.
// Sets up shared data manager and command map for each test.
class HelpCommandTest : public ::testing::TestWithParam<shared_ptr<IO>> {
protected:
    IDataManager* dataManager;
    GetAlgo algo;
    map<string, ICommand*> commands;
    void SetUp() override {
        dataManager = new FileDataManager("data.txt"); 
        commands["post"] = new PostCommand(dataManager); 
        commands["get"] = new GetCommand(dataManager, &algo); 
        commands["patch"] = new PatchCommand(dataManager);
        commands["help"] = new HelpCommand(commands);
        commands["delete"] = new DeleteCommand(dataManager);
    }
    // Clean up dynamically allocated resources after each test
    void TearDown() override {
        for (auto const& [name, cmd] : commands) {
            delete cmd; 
        }
        delete dataManager;
        remove("data.txt");
    }};


//test 1: check if the help command prints all of the commands
TEST_F(HelpCommandTest, PrintHelpCorrectly) {
    MockIO io;
    HelpCommand cmd(commands);
    cmd.execute("", &io);
    string expected =
        "DELETE, arguments: [userid] [productid1] [productid2] ...\n"
        "GET, arguments: [userid] [productid]\n"
        "PATCH, arguments: [userid] [productid1] [productid2] ...\n"
        "POST, arguments: [userid] [productid1] [productid2] ...\n"
        "help\n";
    EXPECT_EQ(io.read(), expected);
}

//test 2: check if the program ignores the help command if it has an excessive string.
TEST_F(HelpCommandTest, IgnoreInvalidCommand){
    MockIO io;
    HelpCommand cmd(commands);
    cmd.execute("abc", &io);
    EXPECT_EQ(io.read(), "");
}

//test 3: check if the help command handles only spaces
TEST_F(HelpCommandTest, HandleOnlySpacesAsArgs){
    MockIO io;
    HelpCommand cmd(commands);
    cmd.execute("   ", &io);
    string expected =
        "DELETE, arguments: [userid] [productid1] [productid2] ...\n"
        "GET, arguments: [userid] [productid]\n"
        "PATCH, arguments: [userid] [productid1] [productid2] ...\n"
        "POST, arguments: [userid] [productid1] [productid2] ...\n"
        "help\n";
    EXPECT_EQ(io.read(), expected);
}