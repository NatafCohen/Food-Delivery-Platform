#include <gtest/gtest.h>
#include <vector>
#include <set>
#include "FileDataManager.h"
#include "User.h"
#include "GetCommand.h"
#include <iostream>
#include <sstream>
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

// Test for GetCommand tests.
class GetCommandTest : public ::testing::TestWithParam<shared_ptr<IO>> {
    protected:
        string filename = "data.txt";
        GetAlgo algo;

    void SetUp() override {
        remove(filename.c_str());
    }

    // Helper function to write test data to the FileDataManager
    void writeData(FileDataManager& dataManager) {
        dataManager.save(1, {100, 101, 102, 103});
        dataManager.save(2, {101, 102, 104, 105, 106});
        dataManager.save(3, {100, 104, 105, 107, 108});
        dataManager.save(6, {100, 103, 104, 110, 111, 112, 113});
        dataManager.save(8, {101, 104, 105, 106, 109, 111, 114});
    }
};


// test1: checking that the output is correct
TEST_F(GetCommandTest, VerifyCorrectOutput) {
    MockIO io;
    FileDataManager dataManager(filename);
    writeData(dataManager);
    GetCommand cmd(&dataManager, &algo);
    cmd.execute("1 104", &io);
    string expected = "200 Ok\n\n105 106 111 110 112 113 107 108 109 114\n";
    EXPECT_EQ(io.read(), expected);
}

// test2: checking that there is no output for invalid user id
TEST_F(GetCommandTest, VerifyNoOutputForInvalidUser) {
    MockIO io;
    FileDataManager dataManager(filename);
    GetCommand cmd(&dataManager, &algo);
    cmd.execute("999 104", &io);
    EXPECT_EQ(io.read(), "");
}

// test3: checking that the output is in Ascending order
TEST_F(GetCommandTest, VerifyAscendingOrder) {
    MockIO io;
    FileDataManager dataManager(filename);
    dataManager.addToMemory(1, 100);
    dataManager.save(2, {100, 200, 50});
    dataManager.save(3, {100, 200, 40});
    GetCommand cmd(&dataManager, &algo);
    cmd.execute("1 200", &io);
    EXPECT_EQ(io.read(), "200 Ok\n\n40 50\n");
}

// test4: checking that it will not recommend the target item
TEST_F(GetCommandTest, ExcludeWatchedAndTargetItems) {
    MockIO io;
    FileDataManager dataManager(filename);
    dataManager.save(1, {10, 20});
    dataManager.save(2, {10, 30, 40});
    GetCommand cmd(&dataManager, &algo);
    cmd.execute("1 30", &io); 
    EXPECT_EQ(io.read(), "200 Ok\n\n40\n");
}

// test 5: checking that the program will ignore invalid input
TEST_F(GetCommandTest, IgnoreNonNumericInput) {
    MockIO io;
    FileDataManager dataManager(filename);
    GetCommand cmd(&dataManager, &algo);
    EXPECT_NO_THROW(cmd.execute("abc xyz", &io));
    EXPECT_NO_THROW(cmd.execute("100 product_name", &io));
    EXPECT_EQ(io.read(), "");
}

// test 6: checking that the program will ignore partial input
TEST_F(GetCommandTest, IgnorePartialInput) {
    MockIO io;
    FileDataManager dataManager(filename);
    GetCommand cmd(&dataManager, &algo);
    EXPECT_NO_THROW(cmd.execute("1", &io));
    EXPECT_EQ(io.read(), "");
}

// test 7: checking that the program will keep running after invalid input
TEST_F(GetCommandTest, ContinuesWorkingAfterInvalidInput) {
    MockIO io;
    FileDataManager dataManager(filename);
    dataManager.save(1, {100});
    dataManager.save(2, {100, 200, 300});
    GetCommand cmd(&dataManager, &algo);
    cmd.execute("error_user error_prod", &io); 
    cmd.execute("1 200", &io);
    EXPECT_EQ(io.read(), "200 Ok\n\n300\n");
}

// test 8: checking that the program will ignore input with more than 1 product
TEST_F(GetCommandTest, IgnoreTooManyProducts) {
    MockIO io;
    FileDataManager dataManager(filename);
    dataManager.save(1, {100});
    GetCommand cmd(&dataManager, &algo);
    cmd.execute("1 100 200", &io); 
    EXPECT_EQ(io.read(), "");
}

// test9: checking that there will not be more than 10 recommended products
TEST_F(GetCommandTest, MaxTenRecommendations) {
    MockIO io;
    FileDataManager dataManager(filename);
    dataManager.addToMemory(1, 100); 
    dataManager.save(2, {100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112});
    GetCommand cmd(&dataManager, &algo);
    cmd.execute("1 100", &io);
    stringstream resultStream(io.read());
    string status, ok;
    resultStream >> status >> ok;
    string product;
    // counting the number of recommended products
    int count = 0;
    while (resultStream >> product) {
        count++;
    }
    EXPECT_EQ(count, 10);
}

// Test10: Verifies that input containing a tab (\t) results in no output/recommendations
TEST_F(GetCommandTest, TabCharacterShouldAbortRecommendation) {
    MockIO io;
    FileDataManager dataManager(filename);
    dataManager.save(1, {10, 20});
    dataManager.save(2, {10, 30});
    GetCommand cmd(&dataManager, &algo);
    cmd.execute("1\t30", &io); 
    EXPECT_EQ(io.read(), "");
}

// test11: Verifies that multiple spaces are still handled correctly
TEST_F(GetCommandTest, MultipleSpacesShouldBeAccepted) {
    MockIO io;
    FileDataManager dataManager(filename);
    dataManager.save(1, {10});
    dataManager.save(2, {10, 30, 40});
    GetCommand cmd(&dataManager, &algo);
    cmd.execute("1      30   ", &io); 
    EXPECT_EQ(io.read(), "200 Ok\n\n40\n");
}