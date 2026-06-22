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
class DeleteDataTest : public ::testing::TestWithParam<shared_ptr<IO>> {
protected:
    string fileName = "data.txt";

    void SetUp() override {
        remove(fileName.c_str());
    }

    // a func to check if a string is in the file
    bool isStringInFile(string targetLine) {
        ifstream file(fileName);
        string line;
        while (getline(file, line)) {
            line.erase(line.find_last_not_of(" \n\r\t") + 1); 
            if (line == targetLine) return true;
        }
        return false;
    }
};

// test1: checking that a product has been deleted from the file succesfuly
TEST_F(DeleteDataTest, DeleteProductFromMemory) {
    MockIO io;
    FileDataManager dataManager(fileName);
    PostCommand post(&dataManager);
    DeleteCommand del(&dataManager);

    post.execute("1 10 20 30", &io);
    del.execute("1 20", &io);

    User* user = dataManager.getUser(1);
    EXPECT_FALSE(isStringInFile("1 10 20 30"));
    EXPECT_TRUE(isStringInFile("1 10 30"));
}

// test2: checking that the deleted product stays deleted after restart
TEST_F(DeleteDataTest, DeleteProductPersistence) {
    MockIO io;
    {
        FileDataManager dataManager(fileName);
        PostCommand post(&dataManager);
        DeleteCommand del(&dataManager);

        post.execute("1 10 20", &io);
        del.execute("1 10", &io);
    }

    FileDataManager newDataManager(fileName);
    newDataManager.load();
    EXPECT_FALSE(isStringInFile("1 10 20"));
    EXPECT_TRUE(isStringInFile("1 20"));
}

// test3: checking that deleting multiple products is done succesfuly
TEST_F(DeleteDataTest, DeleteMultipleProducts) {
    MockIO io;
    FileDataManager dataManager(fileName);
    PostCommand post(&dataManager);
    DeleteCommand del(&dataManager);

    post.execute("1 10 20 30 40", &io);
    del.execute("1 10 30 40", &io);

    EXPECT_FALSE(isStringInFile("1 10 20 30 40"));
    EXPECT_TRUE(isStringInFile("1 20"));
}

// test4: checking that the removal of a product doesn't affect other users
TEST_F(DeleteDataTest, DoNotAffectOtherUsersPersistence) {
    MockIO io;
    FileDataManager dataManager(fileName);
    PostCommand post(&dataManager);
    DeleteCommand del(&dataManager);

    post.execute("1 10", &io);
    post.execute("2 10", &io);
    
    del.execute("1 10", &io);

    EXPECT_TRUE(isStringInFile("2 10"));
    EXPECT_FALSE(isStringInFile("1 10"));
}