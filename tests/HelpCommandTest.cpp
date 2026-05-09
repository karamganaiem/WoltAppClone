#include <gtest/gtest.h>
#include <vector>
#include <string>

#include "../src/commands/HelpCommand.h"
#include "../src/standardOutput/IOutput.h"

/**
 * Test double for IOutput.
 *
 * Captures output instead of printing to console,
 * allowing verification in unit tests.
 */
class TestOutput : public IOutput {

public:
    std::string output;

    /**
     * Stores written text into a string buffer.
     */
    void write(const std::string& text) override {
        output += text;
    }
};

// ==========================
// SANITY TEST
// ==========================

// Verifies that HelpCommand prints the full help message correctly
TEST(HelpCommandTest, PrintsHelpCorrectly) {

    TestOutput out;
    HelpCommand help(out);

    std::vector<std::string> args;

    help.execute(args);

    std::string expected =
        "add [userid] [productid1] [productid2] ...\n"
        "recommend [userid] [productid]\n"
        "help\n";

    EXPECT_EQ(out.output, expected);
}

// ==========================
// NEGATIVE TEST
// ==========================

// Ensures that even with extra arguments,
// HelpCommand still prints the help message correctly
TEST(HelpCommandTest, IgnoresExtraArgumentsButStillPrintsHelp) {

    TestOutput out;
    HelpCommand help(out);

    std::vector<std::string> args = {"help", "extra", "data"};

    help.execute(args);

    EXPECT_NE(out.output.find("add"), std::string::npos);
    EXPECT_NE(out.output.find("recommend"), std::string::npos);
    EXPECT_NE(out.output.find("help"), std::string::npos);
}

// ==========================
// EDGE TEST
// ==========================

// Ensures HelpCommand works even when no arguments are provided
TEST(HelpCommandTest, EmptyArgsStillPrintsHelp) {

    TestOutput out;
    HelpCommand help(out);

    std::vector<std::string> args;

    help.execute(args);

    EXPECT_FALSE(out.output.empty());
}