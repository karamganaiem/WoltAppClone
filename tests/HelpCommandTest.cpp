#include <gtest/gtest.h>
#include <vector>
#include <string>

#include "../src/HelpCommand.h"
#include "../src/IOutput.h"

class TestOutput : public IOutput {
public:
    std::string output;

    void write(const std::string& text) override {
        output += text;
    }
};

// ---------------- SANITY TEST ----------------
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

// ---------------- NEGATIVE TEST ----------------
TEST(HelpCommandTest, IgnoresExtraArgumentsButStillPrintsHelp) {

    TestOutput out;
    HelpCommand help(out);

    std::vector<std::string> args = {"help", "extra", "data"};

    help.execute(args);

    EXPECT_NE(out.output.find("add"), std::string::npos);
    EXPECT_NE(out.output.find("recommend"), std::string::npos);
    EXPECT_NE(out.output.find("help"), std::string::npos);
}

// ---------------- EDGE TEST ----------------
TEST(HelpCommandTest, EmptyArgsStillPrintsHelp) {

    TestOutput out;
    HelpCommand help(out);

    std::vector<std::string> args;

    help.execute(args);

    EXPECT_FALSE(out.output.empty());
}