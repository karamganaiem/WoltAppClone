#include "RecommendationEngine.h"
#include "SimilarityCalculator.h"
#include "RelevantUserFinder.h"
#include "ProductScoreAggregator.h"
#include "ProductRanker.h"
#include <unordered_map>
#include <algorithm>
#include <unordered_set>

int RecommendationEngine::calculateSimilarity(
    const std::unordered_set<int>& userProducts,
    const std::unordered_set<int>& otherProducts
) {
    SimilarityCalculator calculator;
    return calculator.calculateSimilarity(userProducts, otherProducts);
}

std::unordered_map<int, int> RecommendationEngine::calculateSimilarityScores(
    const std::unordered_set<int>& targetUserProducts,
    const std::unordered_map<int, std::unordered_set<int>>& otherUsersProducts
) {
    SimilarityCalculator calculator;
    return calculator.calculateSimilarityScores(targetUserProducts, otherUsersProducts);
}

std::vector<int> RecommendationEngine::findRelevantUsers(
    const std::unordered_map<int, int>& similarityScores,
    int currentUserId,
    int targetProductId,
    const std::unordered_map<int, std::unordered_set<int>>& userProducts
) {
    RelevantUserFinder finder;

    return finder.findRelevantUsers(
        similarityScores,
        currentUserId,
        targetProductId,
        userProducts
    );
}

std::unordered_map<int, int>
RecommendationEngine::aggregateProductScores(
    const std::unordered_map<int, int>& similarUsersScores,
    const std::unordered_map<int, std::unordered_set<int>>& userProducts
) {
    ProductScoreAggregator aggregator;

    return aggregator.aggregateProductScores(
        similarUsersScores,
        userProducts
    );
}

std::vector<int>
RecommendationEngine::findUsersWhoWatchedProduct(
    int targetProductId,
    const std::unordered_map<int, std::unordered_set<int>>& userProducts
) {
    std::vector<int> usersWhoWatched;

    for (const auto& userEntry : userProducts) {
        int userId = userEntry.first;
        const std::unordered_set<int>& products = userEntry.second;

        if (products.count(targetProductId) > 0) {
            usersWhoWatched.push_back(userId);
        }
    }

    return usersWhoWatched;
}

std::unordered_map<int, int>
RecommendationEngine::excludeWatchedProducts(
    const std::unordered_map<int, int>& productScores,
    const std::unordered_set<int>& currentUserProducts
) {
    std::unordered_map<int, int> filteredScores;

    // Remove products already watched by the current user
    for (const auto& productScoreEntry : productScores) {
        int productId = productScoreEntry.first;
        int score = productScoreEntry.second;

        if (currentUserProducts.count(productId) == 0) {
            filteredScores[productId] = score;
        }
    }

    return filteredScores;
}

std::vector<std::pair<int, int>>
RecommendationEngine::sortProductsByScore(
    const std::unordered_map<int, int>& productScores
) {
    ProductRanker ranker;
    return ranker.sortProductsByScore(productScores);
}

std::vector<int>
RecommendationEngine::getTopProducts(
    const std::vector<std::pair<int, int>>& sortedProducts,
    int limit
) {
    ProductRanker ranker;
    return ranker.getTopProducts(sortedProducts, limit);
}

std::vector<int>
RecommendationEngine::recommendProducts(
    int currentUserId,
    int targetProductId,
    const std::unordered_map<int, std::unordered_set<int>>& userProducts
) {
    auto currentUserIt = userProducts.find(currentUserId);

    // Return empty recommendations if user does not exist
    if (currentUserIt == userProducts.end()) {
        return {};
    }

    const std::unordered_set<int>& currentUserProducts =
        currentUserIt->second;

    // Calculate similarity scores for all users
    std::unordered_map<int, int> similarityScores =
        calculateSimilarityScores(
            currentUserProducts,
            userProducts
        );

    // Find users relevant to the target product
    std::vector<int> relevantUsers =
        findRelevantUsers(
            similarityScores,
            currentUserId,
            targetProductId,
            userProducts
        );

    // --- RESTORED ORIGINAL LOGIC: WEIGHTED SUM ---
    std::unordered_map<int, int> relevantUsersScores;
    for (int userId : relevantUsers) {
        relevantUsersScores[userId] = similarityScores[userId];
    }
    // ---------------------------------------------

    // Aggregate recommendation scores
    std::unordered_map<int, int> productScores =
        aggregateProductScores(
            relevantUsersScores,
            userProducts
        );

    // Remove products already watched by the current user
    std::unordered_map<int, int> filteredScores =
        excludeWatchedProducts(
            productScores,
            currentUserProducts
        );

    // Do not recommend the target product itself
    filteredScores.erase(targetProductId);

    // Sort recommendations by score
    std::vector<std::pair<int, int>> sortedProducts =
        sortProductsByScore(filteredScores);

    // Return top 10 recommendations
    return getTopProducts(sortedProducts, 10);
}