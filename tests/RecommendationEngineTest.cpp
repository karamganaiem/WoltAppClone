#include <gtest/gtest.h>
#include "../src/RecommendationEngine.h"
#include <unordered_set>
#include <unordered_map>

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