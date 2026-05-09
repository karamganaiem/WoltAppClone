#ifndef SIMILARITY_CALCULATOR_H
#define SIMILARITY_CALCULATOR_H

#include <unordered_set>
#include <unordered_map>

// Handles similarity calculations between users based on shared products.
class SimilarityCalculator {
public:
    // Returns the number of products shared by two users.
    int calculateSimilarity(
        const std::unordered_set<int>& userProducts,
        const std::unordered_set<int>& otherProducts
    ) const;

    // Returns similarity score for each user compared to the target user.
    std::unordered_map<int, int> calculateSimilarityScores(
        const std::unordered_set<int>& targetUserProducts,
        const std::unordered_map<int, std::unordered_set<int>>& otherUsersProducts
    ) const;
};

#endif