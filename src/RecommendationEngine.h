#pragma once

#include <unordered_set>

class RecommendationEngine {
public:
    static int calculateSimilarity(
        const std::unordered_set<int>& userProducts,
        const std::unordered_set<int>& otherProducts
    );
};