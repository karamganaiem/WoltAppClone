#include "RecommendationEngine.h"
#include <unordered_map>
#include <algorithm>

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
std::unordered_map<int, int> RecommendationEngine::calculateSimilarityScores(
    const std::unordered_set<int>& targetUserProducts,
    const std::unordered_map<int, std::unordered_set<int>>& otherUsersProducts
) {
    std::unordered_map<int, int> scores;

    for (const auto& userEntry : otherUsersProducts) {
        int userId = userEntry.first;
        const std::unordered_set<int>& products = userEntry.second;

        scores[userId] = calculateSimilarity(targetUserProducts, products);
    }

    return scores;
}
std::vector<int> RecommendationEngine::findRelevantUsers(
    const std::unordered_map<int, int>& similarityScores,
    int currentUserId,
    int targetProductId,
    const std::unordered_map<int, std::unordered_set<int>>& userProducts
) {
    std::vector<int> relevantUsers;

    for (const auto& userScore : similarityScores) {
        int userId = userScore.first;
        int score = userScore.second;

        if (userId == currentUserId) {
            continue;
        }

        if (score <= 0) {
            continue;
        }

        auto userProductsEntry = userProducts.find(userId);
        if (userProductsEntry == userProducts.end()) {
            continue;
        }

        const std::unordered_set<int>& products = userProductsEntry->second;
        if (products.count(targetProductId) > 0) {
            relevantUsers.push_back(userId);
        }
    }

    return relevantUsers;
}
std::unordered_map<int, int>
RecommendationEngine::aggregateProductScores(
    const std::unordered_map<int, int>& similarUsersScores,
    const std::unordered_map<int, std::unordered_set<int>>& userProducts
) {
    std::unordered_map<int, int> productScores;

for (const auto& userScoreEntry : similarUsersScores) {
    int userId = userScoreEntry.first;
    int similarityScore = userScoreEntry.second;

    auto userProductsIt = userProducts.find(userId);

    if (userProductsIt == userProducts.end()) {
        continue;
    }

    for (int productId : userProductsIt->second) {
        productScores[productId] += similarityScore;
    }
}

return productScores;
}
std::vector<int>
RecommendationEngine::findUsersWhoWatchedProduct(
    int targetProductId,
    const std::unordered_map<int, std::unordered_set<int>>& userProducts
) {
    std::vector<int> usersWhoWatched;

    for (const auto& userEntry : userProducts) {
        int userId = userEntry.first;
        const std::unordered_set<int>& products = userEntry.second;

        if (products.count(targetProductId) > 0) {
            usersWhoWatched.push_back(userId);
        }
    }

    return usersWhoWatched;
}
std::unordered_map<int, int>
RecommendationEngine::excludeWatchedProducts(
    const std::unordered_map<int, int>& productScores,
    const std::unordered_set<int>& currentUserProducts
) {
    std::unordered_map<int, int> filteredScores;

    for (const auto& productScoreEntry : productScores) {
        int productId = productScoreEntry.first;
        int score = productScoreEntry.second;

        if (currentUserProducts.count(productId) == 0) {
            filteredScores[productId] = score;
        }
    }

    return filteredScores;
}
std::vector<std::pair<int, int>>
RecommendationEngine::sortProductsByScore(
    const std::unordered_map<int, int>& productScores
) {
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
std::vector<int>
RecommendationEngine::getTopProducts(
    const std::vector<std::pair<int, int>>& sortedProducts,
    int limit
) {
    std::vector<int> topProducts;

    for (int i = 0; i < limit && i < static_cast<int>(sortedProducts.size()); i++) {
        topProducts.push_back(sortedProducts[i].first);
    }

    return topProducts;
}
std::vector<int>
RecommendationEngine::recommendProducts(
    int currentUserId,
    int targetProductId,
    const std::unordered_map<int, std::unordered_set<int>>& userProducts
) {
    auto currentUserIt = userProducts.find(currentUserId);

    if (currentUserIt == userProducts.end()) {
        return {};
    }

    const std::unordered_set<int>& currentUserProducts = currentUserIt->second;

    std::unordered_map<int, int> similarityScores =
        calculateSimilarityScores(currentUserProducts, userProducts);

    std::vector<int> relevantUsers =
        findRelevantUsers(
            similarityScores,
            currentUserId,
            targetProductId,
            userProducts
        );

    std::unordered_map<int, int> relevantUsersScores;

    for (int userId : relevantUsers) {
        relevantUsersScores[userId] = similarityScores[userId];
    }

    std::unordered_map<int, int> productScores =
        aggregateProductScores(relevantUsersScores, userProducts);

    std::unordered_map<int, int> filteredScores =
        excludeWatchedProducts(productScores, currentUserProducts);

    filteredScores.erase(targetProductId);

    std::vector<std::pair<int, int>> sortedProducts =
        sortProductsByScore(filteredScores);

    return getTopProducts(sortedProducts, 10);
}

