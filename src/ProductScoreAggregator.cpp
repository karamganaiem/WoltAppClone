#include "ProductScoreAggregator.h"

std::unordered_map<int, int> ProductScoreAggregator::aggregateProductScores(
    const std::unordered_map<int, int>& similarUsersScores,
    const std::unordered_map<int, std::unordered_set<int>>& userProducts
) const {
    std::unordered_map<int, int> productScores;

    // Aggregate recommendation scores from similar users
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