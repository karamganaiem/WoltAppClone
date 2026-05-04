#include <gtest/gtest.h>
#include "../src/RecommendationEngine.h"
#include <unordered_set>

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