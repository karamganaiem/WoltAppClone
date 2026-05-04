#include "RecommendationEngine.h"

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