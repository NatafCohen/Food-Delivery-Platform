#include <gtest/gtest.h>
#include <fstream>
#include <string>
#include "FileDataManager.h"
#include "PostCommand.h"
#include "PatchCommand.h"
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

// Test for PatchCommand tests.
class PatchCommandTest : public ::testing::TestWithParam<shared_ptr<IO>> {
protected:
    string filename = "data.txt";
    // Runs before each test case
    void SetUp() override {
        remove(filename.c_str());
    }
};

// Test 1: Verifies data is added to an EXISTING user
TEST_F(PatchCommandTest, PatchExistingUserSucceeds) {
    MockIO io;
    FileDataManager dataManager(filename);
    PostCommand postCmd(&dataManager);
    PatchCommand patchCmd(&dataManager);
    // Setup: Create user first (PATCH requires existing user)
    postCmd.execute("1 100", &io);
    // Update existing user
    patchCmd.execute("1 101 102", &io);
    User* user = dataManager.getUser(1);
    ASSERT_NE(user, nullptr);
     // Original data remains
    EXPECT_TRUE(user->hasWatched(100));
    // New data added
    EXPECT_TRUE(user->hasWatched(101));
    EXPECT_TRUE(user->hasWatched(102));
}

// Test 2: Verifies PATCH fails if the user does NOT exist
TEST_F(PatchCommandTest, PatchNonExistingUserFails) {
    MockIO io;
    FileDataManager dataManager(filename);
    PatchCommand patchCmd(&dataManager);
    // Attempt to patch a user that hasn't been created
    patchCmd.execute("2 200", &io);
    User* user = dataManager.getUser(2);
    EXPECT_EQ(user, nullptr); // User should not be created by PATCH
}

// Test 3: Verifies input validation (Multiple products for existing user)
TEST_F(PatchCommandTest, MultipleProductsValidation) {
    MockIO io;
    FileDataManager dataManager(filename);
    PostCommand postCmd(&dataManager);
    PatchCommand patchCmd(&dataManager);
    postCmd.execute("3 300", &io);
    // Execute command with multiple products
    patchCmd.execute("3 301 302 303 304 305", &io);
    User* user = dataManager.getUser(3);
    ASSERT_NE(user, nullptr);
    EXPECT_TRUE(user->hasWatched(305));
    EXPECT_EQ(user->getWatched().size(), 6);
}

// Test 4: Invalid input - No product ID provided for existing user
TEST_F(PatchCommandTest, MissingProductIdValidation) {
    MockIO io;
    FileDataManager dataManager(filename);
    PostCommand postCmd(&dataManager);
    PatchCommand patchCmd(&dataManager);
    postCmd.execute("4 400", &io);
    size_t sizeBefore = dataManager.getUser(4)->getWatched().size();
    // Execute command with user but no product IDs
    patchCmd.execute("4", &io);
    EXPECT_EQ(dataManager.getUser(4)->getWatched().size(), sizeBefore);
}

// Test 5: Verifies non-numeric User ID is ignored
TEST_F(PatchCommandTest, NonNumericUserIdIgnored) {
    MockIO io;
    FileDataManager dataManager(filename);
    PatchCommand patchCmd(&dataManager);
    size_t sizeBefore = dataManager.getUsers().size();
    patchCmd.execute("abc 100", &io);
    EXPECT_EQ(dataManager.getUsers().size(), sizeBefore);
}

// Test 6: Verifies non-numeric Product ID is ignored (even if user exists)
TEST_F(PatchCommandTest, NonNumericProductIdIgnored) {
    MockIO io;
    FileDataManager dataManager(filename);
    PostCommand postCmd(&dataManager);
    PatchCommand patchCmd(&dataManager);
    postCmd.execute("10 100", &io);
    size_t productsBefore = dataManager.getUser(10)->getWatched().size();
    // Invalid product ID - should not update user data
    patchCmd.execute("10 101 xyz 102", &io); 
    EXPECT_EQ(dataManager.getUser(10)->getWatched().size(), productsBefore);
}

// Test 7: Verifies that input containing a tab (\t) is ignored
TEST_F(PatchCommandTest, TabCharacterShouldNotPerformTheCommand) {
    MockIO io;
    FileDataManager dataManager(filename);
    PostCommand postCmd(&dataManager);
    PatchCommand patchCmd(&dataManager);
    postCmd.execute("1 10", &io); 
    // Attempt to patch with a tab character
    patchCmd.execute("1\t20", &io);
    User* user = dataManager.getUser(1);
    ASSERT_NE(user, nullptr);
    EXPECT_FALSE(user->hasWatched(20));
}

// Test 8: Verifies that multiple spaces are handled correctly
TEST_F(PatchCommandTest, MultipleSpacesShouldBeAccepted) {
    MockIO io;
    FileDataManager dataManager(filename);
    PostCommand postCmd(&dataManager);
    PatchCommand patchCmd(&dataManager); 
    postCmd.execute("1 10", &io);   
    patchCmd.execute("1      20      30", &io); 
    User* user = dataManager.getUser(1);
    ASSERT_NE(user, nullptr);
    EXPECT_TRUE(user->hasWatched(20));
    EXPECT_TRUE(user->hasWatched(30));
}