#include <gtest/gtest.h>
#include <fstream>
#include <string>
#include "FileDataManager.h"
#include "PostCommand.h"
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

// Test for PostCommand tests.
class PostCommandTest : public ::testing::TestWithParam<shared_ptr<IO>> {
protected:
    string filename = "data.txt";
    // Runs before each test case
    // Ensures the data file is removed so tests start clean
    void SetUp() override {
        remove(filename.c_str());
    }
};

// Test 1: POST should succeed for a new user and add products correctly
TEST_F(PostCommandTest, PostNewUserSucceeds) {
    MockIO io;
    FileDataManager dataManager(filename);
    PostCommand postCmd(&dataManager);
    // Execute POST for a new user
    postCmd.execute("1 100 101", &io);
    User* user = dataManager.getUser(1);
    ASSERT_NE(user, nullptr);
    EXPECT_TRUE(user->hasWatched(100));
    EXPECT_TRUE(user->hasWatched(101));
}

// Test 2: POST should fail if the user already exists in the system
TEST_F(PostCommandTest, PostExistingUserFails) {
    MockIO io;
    FileDataManager dataManager(filename);
    PostCommand postCmd(&dataManager);
    // Create the user for the first time
    postCmd.execute("1 100", &io);
    size_t sizeAfterFirst = dataManager.getUsers().size();
    // Attempt to POST again for the same ID - should fail
    postCmd.execute("1 200", &io);
    User* user = dataManager.getUser(1);
    EXPECT_EQ(dataManager.getUsers().size(), sizeAfterFirst);
    EXPECT_FALSE(user->hasWatched(200));
}

// Test 3: Verifies that multiple spaces between IDs are handled correctly
TEST_F(PostCommandTest, PostWithMultipleSpaces) {
    MockIO io;
    FileDataManager dataManager(filename);
    PostCommand postCmd(&dataManager);
    postCmd.execute("5      100    200", &io);
    User* user = dataManager.getUser(5);
    ASSERT_NE(user, nullptr);
    EXPECT_TRUE(user->hasWatched(100));
    EXPECT_TRUE(user->hasWatched(200));
}

// Test 4: POST with a user ID but no product IDs should not create a user
TEST_F(PostCommandTest, PostMissingProducts) {
    MockIO io;
    FileDataManager dataManager(filename);
    PostCommand postCmd(&dataManager);
    // Only user ID provided
    postCmd.execute("10", &io);
    EXPECT_EQ(dataManager.getUsers().size(), 0);
    EXPECT_EQ(dataManager.getUser(10), nullptr);
}

// Test 5: POST with non-numeric product IDs (garbage input) should be ignored
TEST_F(PostCommandTest, PostWithGarbageInput) {
    MockIO io;
    FileDataManager dataManager(filename);
    PostCommand postCmd(&dataManager);
    // "200abc" is invalid input
    postCmd.execute("1 100 200abc 300", &io);
    EXPECT_EQ(dataManager.getUsers().size(), 0);
}

// Test 6: Verifies that non-numeric user IDs are rejected
TEST_F(PostCommandTest, InvalidUserIdHandling) {
    MockIO io;
    FileDataManager dataManager(filename);
    PostCommand postCmd(&dataManager);
    // "abc" is not a valid user ID
    postCmd.execute("abc 100", &io);
    EXPECT_EQ(dataManager.getUsers().size(), 0);
}

// Test 7: Verifies that input containing a tab character is ignored
TEST_F(PostCommandTest, TabCharacterShouldIgnoreCommand) {
    MockIO io;
    FileDataManager dataManager(filename);
    PostCommand postCmd(&dataManager);
    // Input with tab should be rejected
    postCmd.execute("1\t100", &io);
    EXPECT_EQ(dataManager.getUser(1), nullptr);
}