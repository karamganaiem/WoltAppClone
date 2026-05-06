<<<<<<< HEAD
// Unit tests for RecommendationEngine recommendation logic.
=======
>>>>>>> origin/main
#include <gtest/gtest.h>
#include "../src/RecommendationEngine.h"
#include <unordered_set>
#include <unordered_map>
#include <vector>
#include <algorithm>

<<<<<<< HEAD
// Tests for similarity calculation between users.
=======
>>>>>>> origin/main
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

<<<<<<< HEAD
// Tests for filtering relevant users for recommendations.
=======
>>>>>>> origin/main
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
TEST(RecommendationEngineTest,
ReturnsOnlyUsersWhoWatchedTargetProduct) {

    RecommendationEngine engine;

    std::unordered_map<int, std::unordered_set<int>> userProducts = {
        {2, {101, 104}},
        {3, {105, 106}},
        {4, {104, 107}}
    };

    std::vector<int> result =
        engine.findUsersWhoWatchedProduct(
            104,
            userProducts
        );

    EXPECT_EQ(result.size(), 2);

    EXPECT_TRUE(
        std::find(result.begin(), result.end(), 2)
        != result.end()
    );

    EXPECT_TRUE(
        std::find(result.begin(), result.end(), 4)
        != result.end()
    );
}
TEST(RecommendationEngineTest, ExcludesAlreadyWatchedProducts) {
    RecommendationEngine engine;

    std::unordered_map<int, int> productScores = {
        {100, 5},
        {101, 4},
        {200, 3},
        {201, 2}
    };

    std::unordered_set<int> currentUserProducts = {100, 101};

    std::unordered_map<int, int> result =
        engine.excludeWatchedProducts(
            productScores,
            currentUserProducts
        );

    EXPECT_EQ(result.size(), 2);
    EXPECT_EQ(result[200], 3);
    EXPECT_EQ(result[201], 2);

    EXPECT_EQ(result.count(100), 0);
    EXPECT_EQ(result.count(101), 0);
}
<<<<<<< HEAD
// Tests for recommendation sorting and ranking logic.
=======
>>>>>>> origin/main
TEST(RecommendationEngineTest, SortsProductsByScoreDescending) {
    RecommendationEngine engine;

    std::unordered_map<int, int> productScores = {
        {100, 5},
        {101, 2},
        {102, 8},
        {103, 4}
    };

    std::vector<std::pair<int, int>> result =
        engine.sortProductsByScore(productScores);

    EXPECT_EQ(result[0].first, 102);
    EXPECT_EQ(result[1].first, 100);
    EXPECT_EQ(result[2].first, 103);
    EXPECT_EQ(result[3].first, 101);
}
TEST(RecommendationEngineTest, BreaksTiesByProductIdAscending) {
    RecommendationEngine engine;

    std::unordered_map<int, int> productScores = {
        {111, 3},
        {106, 3},
        {112, 2},
        {110, 2},
        {105, 4}
    };

    std::vector<std::pair<int, int>> result =
        engine.sortProductsByScore(productScores);

    EXPECT_EQ(result[0].first, 105);

    EXPECT_EQ(result[1].first, 106);
    EXPECT_EQ(result[2].first, 111);

    EXPECT_EQ(result[3].first, 110);
    EXPECT_EQ(result[4].first, 112);
}
TEST(RecommendationEngineTest, ReturnsTopTenProducts) {
    RecommendationEngine engine;

    std::vector<std::pair<int, int>> sortedProducts = {
        {101, 20},
        {102, 19},
        {103, 18},
        {104, 17},
        {105, 16},
        {106, 15},
        {107, 14},
        {108, 13},
        {109, 12},
        {110, 11},
        {111, 10},
        {112, 9}
    };

    std::vector<int> result =
        engine.getTopProducts(sortedProducts, 10);

    EXPECT_EQ(result.size(), 10);

    EXPECT_EQ(result[0], 101);
    EXPECT_EQ(result[9], 110);

    EXPECT_EQ(
        std::find(result.begin(), result.end(), 111),
        result.end()
    );
}
<<<<<<< HEAD
// End-to-end recommendation generation test.
=======
>>>>>>> origin/main
TEST(RecommendationEngineTest, GeneratesProductRecommendations) {
    RecommendationEngine engine;

    std::unordered_map<int, std::unordered_set<int>> userProducts = {
        {1, {100, 101, 102, 103}},
        {2, {101, 102, 104, 105, 106}},
        {3, {100, 104, 105, 107, 108}},
        {4, {101, 105, 106, 107}}
    };

    std::vector<int> recommendations =
        engine.recommendProducts(
            1,
            104,
            userProducts
        );

    ASSERT_FALSE(recommendations.empty());

    EXPECT_EQ(recommendations[0], 105);
    EXPECT_EQ(recommendations[1], 106);
}
<<<<<<< HEAD
TEST(RecommendationEngineTest, GeneratesRecommendationsMatchingAssignmentExample) {
    RecommendationEngine engine;

    std::unordered_map<int, std::unordered_set<int>> userProducts = {
        {1, {100, 101, 102, 103}},
        {2, {101, 102, 104, 105, 106}},
        {3, {100, 104, 105, 107, 108}},
        {4, {101, 105, 106, 107, 109, 110}},
        {5, {100, 102, 103, 105, 108, 111}},
        {6, {100, 103, 104, 110, 111, 112, 113}},
        {7, {102, 105, 106, 107, 108, 109, 110}},
        {8, {101, 104, 105, 106, 109, 111, 114}},
        {9, {100, 103, 105, 107, 112, 113, 115}},
        {10, {100, 102, 105, 106, 107, 109, 110, 116}}
    };

    std::vector<int> recommendations =
        engine.recommendProducts(
            1,
            104,
            userProducts
        );

    std::vector<int> expected = {
        105, 106, 111, 110, 112, 113, 107, 108, 109, 114
    };

    EXPECT_EQ(recommendations, expected);
}
=======
>>>>>>> origin/main
