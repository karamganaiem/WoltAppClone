#pragma once

#include <unordered_set>
#include <unordered_map>

class RecommendationEngine {
public:
    static int calculateSimilarity(
        const std::unordered_set<int>& userProducts,
        const std::unordered_set<int>& otherProducts
    );

    static std::unordered_map<int, int> calculateSimilarityScores(
        const std::unordered_set<int>& targetUserProducts,
        const std::unordered_map<int, std::unordered_set<int>>& otherUsersProducts
    );
};