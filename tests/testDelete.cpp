#include <gtest/gtest.h>
#include <fstream>
#include <string>
#include "FileDataManager.h"
#include "PostCommand.h"
#include "DeleteCommand.h"
#include "StdIO.h"
#include "SocketIO.h"
#include "IO.h"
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
// Test for DeleteCommand tests.
class DeleteCommandTest : public ::testing::TestWithParam<shared_ptr<IO>> {
protected:
    string filename = "data.txt";
    // Runs before each test case
    // Ensures the data file is removed so tests start clean
    void SetUp() override {
        remove(filename.c_str());
    }
};

// Test 1: Verifies successful deletion of specific products
TEST_F(DeleteCommandTest, VerifyDeletedProducts) {
    MockIO io;
    FileDataManager dataManager(filename);
    PostCommand postCmd(&dataManager);
    DeleteCommand deleteCmd(&dataManager);
    // Setup data
    postCmd.execute("1 100 101 102", &io);
    // Execute delete
    deleteCmd.execute("1 100 102", &io);
    User* user = dataManager.getUser(1);
    ASSERT_NE(user, nullptr);
    EXPECT_FALSE(user->hasWatched(100));
    EXPECT_TRUE(user->hasWatched(101));
    EXPECT_FALSE(user->hasWatched(102));
}


// Test 2: Verifies delete on non-existing user
TEST_F(DeleteCommandTest, DeleteNonExistingUser) {
    MockIO io;
    FileDataManager dataManager(filename);
    DeleteCommand deleteCmd(&dataManager);
    size_t sizeBefore = dataManager.getUsers().size();
    EXPECT_NO_THROW(deleteCmd.execute("999 100", &io));
    EXPECT_EQ(dataManager.getUsers().size(), sizeBefore);
}

// Test 3: Verifies deleting product that does not exist for user
TEST_F(DeleteCommandTest, DeleteNonExistingProduct) {
    MockIO io;
    FileDataManager dataManager(filename);
    PostCommand postCmd(&dataManager);
    DeleteCommand deleteCmd(&dataManager);
    postCmd.execute("1 100", &io);
    EXPECT_NO_THROW(deleteCmd.execute("1 999", &io));
    User* user = dataManager.getUser(1);
    ASSERT_NE(user, nullptr);
    EXPECT_TRUE(user->hasWatched(100));
}

// Test 4: Verifies invalid input (missing arguments)
TEST_F(DeleteCommandTest, InvalidArgumentsShouldNotChangeData) {
    MockIO io;
    FileDataManager dataManager(filename);
    PostCommand postCmd(&dataManager);
    DeleteCommand deleteCmd(&dataManager);
    postCmd.execute("1 100 101", &io);
    size_t sizeBefore = dataManager.getUsers().size();
    EXPECT_NO_THROW(deleteCmd.execute("1", &io));
    EXPECT_EQ(dataManager.getUsers().size(), sizeBefore);
    User* user = dataManager.getUser(1);
    EXPECT_TRUE(user->hasWatched(100));
    EXPECT_TRUE(user->hasWatched(101));

}

// Test 5: Verifies empty input does nothing
TEST_F(DeleteCommandTest, EmptyArgumentsShouldNotCrash) {
    MockIO io;
    FileDataManager dataManager(filename);
    DeleteCommand deleteCmd(&dataManager);
    EXPECT_NO_THROW(deleteCmd.execute("", &io));
    EXPECT_NO_THROW(deleteCmd.execute("   ", &io));
}


// Test 6: Verifies that input containing a tab character is ignored
TEST_F(DeleteCommandTest, TabCharacterShouldIgnoreCommand) {
    MockIO io;
    FileDataManager dataManager(filename);
    PostCommand postCmd(&dataManager);
    DeleteCommand deleteCmd(&dataManager);
    // Setup data
    postCmd.execute("1 100 101 102", &io);
    // Execute delete
    deleteCmd.execute("1\t102\t100", &io);
    User* user = dataManager.getUser(1);
    ASSERT_NE(user, nullptr);
    EXPECT_TRUE(user->hasWatched(100));
    EXPECT_TRUE(user->hasWatched(101));
    EXPECT_TRUE(user->hasWatched(102));
}

// Test 7: Verifies that input containing multiple spaces executes
TEST_F(DeleteCommandTest, DeleteWithMultipleSpaces) {
    MockIO io;
    FileDataManager dataManager(filename);
    PostCommand postCmd(&dataManager);
    DeleteCommand deleteCmd(&dataManager);
    // Setup data
    postCmd.execute("1 100 101 102", &io);
    // Execute delete
    deleteCmd.execute("1       102       100", &io);
    User* user = dataManager.getUser(1);
    ASSERT_NE(user, nullptr);
    EXPECT_FALSE(user->hasWatched(100));
    EXPECT_TRUE(user->hasWatched(101));
    EXPECT_FALSE(user->hasWatched(102));
}

// Test 8: delete with non-numeric product IDs (garbage input) should be ignored
TEST_F(DeleteCommandTest, DeleteWithGarbageInput) {
    MockIO io;
    FileDataManager dataManager(filename);
    DeleteCommand deleteCmd(&dataManager);
    PostCommand postCmd(&dataManager);
    postCmd.execute("1 100 101 102", &io);
    deleteCmd.execute("1 100 abc 101", &io);
    User* user = dataManager.getUser(1);
    ASSERT_NE(user, nullptr);
    EXPECT_TRUE(user->hasWatched(100));
    EXPECT_TRUE(user->hasWatched(101));
    EXPECT_TRUE(user->hasWatched(102));

}