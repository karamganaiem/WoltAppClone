#include "RecommendationEngine.h"
#include <unordered_map>

int RecommendationEngine::calculateSimilarity(
    const std::unordered_set<int>& userProducts,
    const std::unordered_set<int>& otherProducts
) {
    int commonCount = 0;

    for (int product : userProducts) {
        if (otherProducts.count(product)) {
            commonCount++;
        }
    }

    return commonCount;
}
std::unordered_map<int, int> RecommendationEngine::calculateSimilarityScores(
    const std::unordered_set<int>& targetUserProducts,
    const std::unordered_map<int, std::unordered_set<int>>& otherUsersProducts
) {
    std::unordered_map<int, int> scores;

    for (const auto& userEntry : otherUsersProducts) {
        int userId = userEntry.first;
        const std::unordered_set<int>& products = userEntry.second;

        scores[userId] = calculateSimilarity(targetUserProducts, products);
    }

    return scores;
}
std::vector<int> RecommendationEngine::findRelevantUsers(
    const std::unordered_map<int, int>& similarityScores,
    int currentUserId,
    int targetProductId,
    const std::unordered_map<int, std::unordered_set<int>>& userProducts
) {
    std::vector<int> relevantUsers;

    for (const auto& userScore : similarityScores) {
        int userId = userScore.first;
        int score = userScore.second;

        if (userId == currentUserId) {
            continue;
        }

        if (score <= 0) {
            continue;
        }

        auto userProductsEntry = userProducts.find(userId);
        if (userProductsEntry == userProducts.end()) {
            continue;
        }

        const std::unordered_set<int>& products = userProductsEntry->second;
        if (products.count(targetProductId) > 0) {
            relevantUsers.push_back(userId);
        }
    }

    return relevantUsers;
}
std::unordered_map<int, int>
RecommendationEngine::aggregateProductScores(
    const std::unordered_map<int, int>& similarUsersScores,
    const std::unordered_map<int, std::unordered_set<int>>& userProducts
) {
    std::unordered_map<int, int> productScores;

for (const auto& userScoreEntry : similarUsersScores) {
    int userId = userScoreEntry.first;
    int similarityScore = userScoreEntry.second;

    auto userProductsIt = userProducts.find(userId);

    if (userProductsIt == userProducts.end()) {
        continue;
    }

    for (int productId : userProductsIt->second) {
        productScores[productId] += similarityScore;
    }
}

return productScores;
}