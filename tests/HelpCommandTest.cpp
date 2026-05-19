#include <gtest/gtest.h>
#include "../src/commands/HelpCommand.h"
#include <vector>
#include <string>
#include <algorithm>

using namespace std;

/**
 *
 * These tests validate the HelpCommand output,
 * ensuring it correctly returns the list of supported commands
 * and their usage instructions.
 */

//
// =========================
// Sanity Tests
// =========================
//

/**
 * Test: Verify full help menu output is correct.
 *
 * Scenario:
 * - HelpCommand is executed with no arguments
 *
 * Expected:
 * - Output matches the predefined help menu exactly
 */
TEST(HelpCommandTest, CorrectHelpOutput) {

    HelpCommand helpCommand;

    string output = helpCommand.execute({"help"});

    // Expected help menu output
    string expectedoutput =
        "DELETE, arguments: [userid] [productid1] [productid2] ...\n"
        "GET, arguments: [userid] [productid]\n"
        "PATCH, arguments: [userid] [productid1] [productid2] ...\n"
        "POST, arguments: [userid] [productid1] [productid2] ...\n"
        "help\n";

    // Validate exact match
    EXPECT_EQ(expectedoutput, output);
}

/**
 * Test: Ensure help output is not empty.
 *
 * Scenario:
 * - HelpCommand is executed
 *
 * Expected:
 * - Output should not be empty string
 */
TEST(HelpCommandTest, CorrectHelpOutputSize) {

    HelpCommand helpCommand;

    string output = helpCommand.execute({"help"});

    EXPECT_FALSE(output.empty());
}

TEST(HelpCommandTest, ReturnsBadRequestWhenExtraArguments) {
    HelpCommand helpCommand;

    EXPECT_EQ(helpCommand.execute({"help", "extra"}), "400 Bad Request\n");
    EXPECT_EQ(helpCommand.execute({"help", "1", "2"}), "400 Bad Request\n");
}
