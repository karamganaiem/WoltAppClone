#include "RelevantUserFinder.h"

std::vector<int> RelevantUserFinder::findRelevantUsers(
    const std::unordered_map<int, int>& similarityScores,
    int currentUserId,
    int targetProductId,
    const std::unordered_map<int, std::unordered_set<int>>& userProducts
) const {
    std::vector<int> relevantUsers;

    for (const auto& userScore : similarityScores) {
        int userId = userScore.first;
        int score = userScore.second;

        // Skip current user
        if (userId == currentUserId) {
            continue;
        }

        // Skip users with no similarity
        if (score <= 0) {
            continue;
        }

        auto userProductsEntry = userProducts.find(userId);
        if (userProductsEntry == userProducts.end()) {
            continue;
        }

        const std::unordered_set<int>& products =
            userProductsEntry->second;

        // Keep only users who watched the target product
        if (products.count(targetProductId) > 0) {
            relevantUsers.push_back(userId);
        }
    }

    return relevantUsers;
}