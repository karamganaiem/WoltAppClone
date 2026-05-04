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