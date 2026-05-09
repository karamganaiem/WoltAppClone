#ifndef RELEVANT_USER_FINDER_H
#define RELEVANT_USER_FINDER_H

#include <unordered_map>
#include <unordered_set>
#include <vector>

// Finds users relevant for recommendations based on similarity and target product.
class RelevantUserFinder {
public:
    std::vector<int> findRelevantUsers(
        const std::unordered_map<int, int>& similarityScores,
        int currentUserId,
        int targetProductId,
        const std::unordered_map<int, std::unordered_set<int>>& userProducts
    ) const;
};

#endif