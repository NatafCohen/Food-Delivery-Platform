#include <gtest/gtest.h>
#include <fstream>
#include <string>
#include "FileDataManager.h"
#include "PatchCommand.h"
#include "PostCommand.h"
using namespace std;

// Test for SaveData tests.
class SaveDataTest : public ::testing::Test {
protected:
        string filename = "data.txt";
    void SetUp() override { 
        remove(filename.c_str()); }
};

// Test 1: test that addData correctly writes to the file in the expected format
TEST_F(SaveDataTest, WriteCorrectFormat) {
    FileDataManager dm(filename);
    dm.save(1, {101, 102});
    ifstream file(filename);
    string line;
    getline(file, line);
    EXPECT_EQ(line, "1 101 102");
    file.close();
}

// Test 2: test that addData appends to the file rather than overwriting existing data
TEST_F(SaveDataTest, VerifyAppendMode) {
    FileDataManager dm(filename);
    dm.save(1, {101});
    dm.save(2, {202});
    ifstream file(filename);
    string line1, line2;
    getline(file, line1);
    getline(file, line2);
    EXPECT_EQ(line1, "1 101");
    EXPECT_EQ(line2, "2 202");
    file.close();
}

// Test 3: test that addData creates the file if it does not exist
TEST_F(SaveDataTest, CreateFileIfNotExist) {
    string newFile = "brand_new_file.txt";
    remove(newFile.c_str());
    FileDataManager dm(newFile);
    EXPECT_NO_THROW({
    dm.save(1, {101}); });
    ifstream file(newFile);
    EXPECT_TRUE(file.is_open()); 
    string line;
    getline(file, line);
    EXPECT_EQ(line, "1 101");
    file.close();
    remove(newFile.c_str()); 
}