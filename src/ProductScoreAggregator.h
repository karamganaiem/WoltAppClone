#ifndef PRODUCT_SCORE_AGGREGATOR_H
#define PRODUCT_SCORE_AGGREGATOR_H

#include <unordered_map>
#include <unordered_set>

// Aggregates product recommendation scores from relevant users.
class ProductScoreAggregator {
public:
    std::unordered_map<int, int> aggregateProductScores(
        const std::unordered_map<int, int>& similarUsersScores,
        const std::unordered_map<int, std::unordered_set<int>>& userProducts
    ) const;
};

#endif