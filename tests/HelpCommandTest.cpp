#include <gtest/gtest.h>
#include "../src/commands/HelpCommand.h"
#include <vector>
#include <string>
#include <algorithm>

using namespace std;


//  check if the HelpCommand output in correct
TEST(HelpCommandTest, CorrectHelpOutput) {
    HelpCommand helpCommand;

    // execute the command
    string output = helpCommand.execute({});

    // check that the output matches the expected lines
    string expectedoutput =
        "DELETE, arguments:[userid] [productid1] [productid2] ...\n"
        "GET, arguments: [userid] [productid]\n"
        "PATCH, arguments: [userid] [productid1] [productid2] ...\n"
        "POST, arguments: [userid] [productid1] [productid2] ...\n"
        "help\n";
    EXPECT_EQ(expectedoutput, output);
}

    // check if the output is not empty
TEST(HelpCommandTest, CorrectHelpOutputSize) {
    HelpCommand helpCommand;

    // execute the command
    string output = helpCommand.execute({});

    EXPECT_FALSE(output.empty());

}