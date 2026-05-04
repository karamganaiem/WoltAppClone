#pragma once

#include <unordered_set>
#include <unordered_map>
#include <vector>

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
    std::vector<int> findRelevantUsers(
    const std::unordered_map<int, int>& similarityScores,
    int currentUserId,
    int targetProductId,
    const std::unordered_map<int, std::unordered_set<int>>& userProducts
);
    static std::unordered_map<int, int> aggregateProductScores(
    const std::unordered_map<int, int>& similarUsersScores,
    const std::unordered_map<int, std::unordered_set<int>>& userProducts
);
};