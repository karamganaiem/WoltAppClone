#include "SimilarityCalculator.h"

/**
 * Computes intersection size between two product sets.
 * Time Complexity: O(n) where n = userProducts size
 */
int SimilarityCalculator::calculateSimilarity(
    const std::unordered_set<int>& userProducts,
    const std::unordered_set<int>& otherProducts
) const {
    int commonCount = 0;

    for (int product : userProducts) {
        if (otherProducts.count(product)) {
            commonCount++;
        }
    }

    return commonCount;
}

/**
 * Iterates over all users and computes similarity score for each.
 * Delegates the actual comparison to calculateSimilarity().
 */
std::unordered_map<int, int> SimilarityCalculator::calculateSimilarityScores(
    const std::unordered_set<int>& targetUserProducts,
    const std::unordered_map<int, std::unordered_set<int>>& otherUsersProducts
) const {
    std::unordered_map<int, int> scores;

    for (const auto& userEntry : otherUsersProducts) {
        int userId = userEntry.first;
        const std::unordered_set<int>& products = userEntry.second;

        scores[userId] = calculateSimilarity(targetUserProducts, products);
    }

    return scores;
}