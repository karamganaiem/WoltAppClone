#include <gtest/gtest.h>
#include "../src/RecommendationEngine.h"
#include <unordered_set>
#include <unordered_map>
#include <vector>
#include <algorithm>

TEST(RecommendationEngineTest, CalculatesCommonProductsCorrectly) {
    RecommendationEngine engine;

    std::unordered_set<int> userProducts = {100, 101, 102, 103};
    std::unordered_set<int> otherProducts = {101, 102, 104, 105};

    int result = engine.calculateSimilarity(userProducts, otherProducts);

    EXPECT_EQ(result, 2);
}

TEST(RecommendationEngineTest, ReturnsZeroWhenNoCommonProducts) {
    RecommendationEngine engine;

    std::unordered_set<int> userProducts = {100, 101};
    std::unordered_set<int> otherProducts = {200, 201};

    int result = engine.calculateSimilarity(userProducts, otherProducts);

    EXPECT_EQ(result, 0);
}

TEST(RecommendationEngineTest, HandlesEmptyProductSet) {
    RecommendationEngine engine;

    std::unordered_set<int> userProducts = {};
    std::unordered_set<int> otherProducts = {100, 101};

    int result = engine.calculateSimilarity(userProducts, otherProducts);

    EXPECT_EQ(result, 0);
}

TEST(RecommendationEngineTest, CalculatesSimilarityScoresForMultipleUsers) {
    std::unordered_set<int> targetUserProducts = {1, 2, 3};

    std::unordered_map<int, std::unordered_set<int>> otherUsersProducts = {
        {10, {2, 3, 4}},
        {20, {5, 6}},
        {30, {1, 3}}
    };

    std::unordered_map<int, int> scores =
        RecommendationEngine::calculateSimilarityScores(
            targetUserProducts,
            otherUsersProducts
        );

    EXPECT_EQ(scores[10], 2);
    EXPECT_EQ(scores[20], 0);
    EXPECT_EQ(scores[30], 2);
}

TEST(RecommendationEngineTest,
     FindRelevantUsersReturnsOnlyUsersWithPositiveSimilarity) {
    RecommendationEngine engine;

    int currentUserId = -1;
    int targetProductId = 101;

    std::unordered_map<int, int> similarityScores = {
        {1, 3},
        {2, 0},
        {3, 5},
        {4, 0},
        {5, 1}
    };

    std::unordered_map<int, std::unordered_set<int>> userProducts = {
        {1, {101}},
        {2, {101}},
        {3, {101}},
        {4, {101}},
        {5, {101}}
    };

    std::vector<int> relevantUsers =
        engine.findRelevantUsers(
            similarityScores,
            currentUserId,
            targetProductId,
            userProducts
        );

    std::vector<int> expected = {1, 3, 5};

    std::sort(relevantUsers.begin(), relevantUsers.end());
    std::sort(expected.begin(), expected.end());

    EXPECT_EQ(relevantUsers, expected);
}

TEST(RecommendationEngineTest,
     ExcludesCurrentUserFromRelevantUsers) {
    RecommendationEngine engine;

    int currentUserId = 1;
    int targetProductId = 101;

    std::unordered_map<int, int> similarityScores = {
        {1, 5},
        {2, 3},
        {3, 2}
    };

    std::unordered_map<int, std::unordered_set<int>> userProducts = {
        {1, {101}},
        {2, {101}},
        {3, {101}}
    };

    std::vector<int> relevantUsers =
        engine.findRelevantUsers(
            similarityScores,
            currentUserId,
            targetProductId,
            userProducts
        );

    std::vector<int> expected = {2, 3};

    std::sort(relevantUsers.begin(), relevantUsers.end());
    std::sort(expected.begin(), expected.end());

    EXPECT_EQ(relevantUsers, expected);
}

TEST(RecommendationEngineTest,
     ReturnsOnlyUsersWhoInteractedWithTargetProduct) {
    RecommendationEngine engine;

    int currentUserId = 1;
    int targetProductId = 101;

    std::unordered_map<int, int> similarityScores = {
        {1, 5},
        {2, 3},
        {3, 4},
        {4, 2},
        {5, 0}
    };

    std::unordered_map<int, std::unordered_set<int>> userProducts = {
        {1, {101, 102}},
        {2, {101, 200}},
        {3, {300, 400}},
        {4, {101, 500}},
        {5, {101, 600}}
    };

    std::vector<int> relevantUsers =
        engine.findRelevantUsers(
            similarityScores,
            currentUserId,
            targetProductId,
            userProducts
        );

    std::vector<int> expected = {2, 4};

    std::sort(relevantUsers.begin(), relevantUsers.end());
    std::sort(expected.begin(), expected.end());

    EXPECT_EQ(relevantUsers, expected);
}
TEST(RecommendationEngineTest, AggregatesProductScoresFromSimilarUsers) {
    RecommendationEngine engine;

    std::unordered_map<int, int> similarUsersScores = {
        {2, 3},
        {3, 1}
    };

    std::unordered_map<int, std::unordered_set<int>> userProducts = {
        {2, {100, 101}},
        {3, {101, 102}}
    };

    std::unordered_map<int, int> result =
        engine.aggregateProductScores(
            similarUsersScores,
            userProducts
        );

    EXPECT_EQ(result[100], 3);
    EXPECT_EQ(result[101], 4);
    EXPECT_EQ(result[102], 1);
}