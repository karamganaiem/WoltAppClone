#include "ProductRanker.h"
#include <algorithm>

std::vector<std::pair<int, int>> ProductRanker::sortProductsByScore(
    const std::unordered_map<int, int>& productScores
) const {
    std::vector<std::pair<int, int>> sortedProducts(
        productScores.begin(),
        productScores.end()
    );

    std::sort(
        sortedProducts.begin(),
        sortedProducts.end(),
        [](const std::pair<int, int>& firstProduct,
           const std::pair<int, int>& secondProduct) {

            if (firstProduct.second != secondProduct.second) {
                return firstProduct.second > secondProduct.second;
            }

            return firstProduct.first < secondProduct.first;
        }
    );

    return sortedProducts;
}

std::vector<int> ProductRanker::getTopProducts(
    const std::vector<std::pair<int, int>>& sortedProducts,
    int limit
) const {
    std::vector<int> topProducts;

    for (int i = 0; i < limit && i < static_cast<int>(sortedProducts.size()); i++) {
        topProducts.push_back(sortedProducts[i].first);
    }

    return topProducts;
}