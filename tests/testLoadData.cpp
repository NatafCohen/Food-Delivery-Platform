#include <gtest/gtest.h>
#include <fstream>
#include "FileDataManager.h"
#include "PostCommand.h"
#include "PatchCommand.h"
#include "StdIO.h"
#include "SocketIO.h"
#include "IO.h"
#include <set>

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

// Test for LoadData tests.
class LoadDataTest : public ::testing::TestWithParam<shared_ptr<IO>> {
protected:
    string fileName = "data.txt";
    void SetUp() override {
        remove(fileName.c_str());
    }
};

// test 1: checking that after restart the user is loaded
TEST_F(LoadDataTest, LoadBasicDataAfterRestart) {
    MockIO io;
    // create data and close
    {
        FileDataManager dataManager(fileName);
        PostCommand cmd(&dataManager);
        cmd.execute("1 10 20", &io);
    }
    FileDataManager newManager(fileName);
    User* user = newManager.getUser(1);
    ASSERT_NE(user, nullptr);
    EXPECT_EQ(user->getWatched().size(), 2);
    EXPECT_TRUE(user->hasWatched(10));
}

// test 2: checking that all the users and data are loaded correctly
TEST_F(LoadDataTest, LoadMultipleUsersPersistence) {
    MockIO io;
    {
        FileDataManager dataManager(fileName);
        PostCommand cmd(&dataManager);
        cmd.execute("1 10", &io);
        cmd.execute("2 20 30", &io);
    }
    FileDataManager newManager(fileName);
    User* user = newManager.getUser(1);
    User* user2 = newManager.getUser(2);
    ASSERT_NE(user, nullptr);
    ASSERT_NE(user2, nullptr);
    EXPECT_EQ(user2->getWatched().size(), 2);
    EXPECT_TRUE(user->hasWatched(10));
    EXPECT_TRUE(user2->hasWatched(20));
}

// test 3: restarting multiple times and checking that the data is loaded correctly
TEST_F(LoadDataTest, PersistenceAfterUpdate) {
    MockIO io;
    {
        FileDataManager dataManager(fileName);
        PostCommand cmd(&dataManager);
        cmd.execute("1 10", &io);
    }
    {
        FileDataManager dataManager(fileName);
        PatchCommand cmd(&dataManager);
        cmd.execute("1 20", &io); 
    }
    FileDataManager newManager(fileName);
    User* user = newManager.getUser(1);
    ASSERT_NE(user, nullptr);
    EXPECT_EQ(user->getWatched().size(), 2);
}

// test 4: checking that the app won't shut down if the file is missing
TEST_F(LoadDataTest, DoesNotThrowWhenFileMissing) {
    MockIO io;
    EXPECT_NO_THROW({
        FileDataManager dataManager("non_existent_file.txt");
    });
}

// test 5: checking that the data is loaded in the correct format
TEST_F(LoadDataTest, VerifyFileFormat) {
    MockIO io;
    {
        FileDataManager dataManager(fileName);
        PostCommand cmd(&dataManager);
        cmd.execute("1 10 20", &io);
    }
    ifstream file(fileName);
    string line;
    getline(file, line);
    string expected = "1 10 20"; 
    EXPECT_EQ(line, expected);
}