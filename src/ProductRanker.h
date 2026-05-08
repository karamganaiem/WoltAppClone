#ifndef PRODUCT_RANKER_H
#define PRODUCT_RANKER_H

#include <unordered_map>
#include <vector>
#include <utility>

// Responsible for sorting and selecting top recommended products.
class ProductRanker {
public:
    std::vector<std::pair<int, int>> sortProductsByScore(
        const std::unordered_map<int, int>& productScores
    ) const;

    std::vector<int> getTopProducts(
        const std::vector<std::pair<int, int>>& sortedProducts,
        int limit
    ) const;
};

#endif