#include "RecommendationEngine.h"
#include <unordered_map>
#include <algorithm>

int RecommendationEngine::calculateSimilarity(
    const std::unordered_set<int>& userProducts,
    const std::unordered_set<int>& otherProducts
) {
    int commonCount = 0;

<<<<<<< HEAD
    // Count common watched products between two users
=======
>>>>>>> origin/main
    for (int product : userProducts) {
        if (otherProducts.count(product)) {
            commonCount++;
        }
    }

    return commonCount;
}
<<<<<<< HEAD

std::unordered_map<int, int>
RecommendationEngine::calculateSimilarityScores(
=======
std::unordered_map<int, int> RecommendationEngine::calculateSimilarityScores(
>>>>>>> origin/main
    const std::unordered_set<int>& targetUserProducts,
    const std::unordered_map<int, std::unordered_set<int>>& otherUsersProducts
) {
    std::unordered_map<int, int> scores;

<<<<<<< HEAD
    // Calculate similarity score for each user
=======
>>>>>>> origin/main
    for (const auto& userEntry : otherUsersProducts) {
        int userId = userEntry.first;
        const std::unordered_set<int>& products = userEntry.second;

<<<<<<< HEAD
        scores[userId] =
            calculateSimilarity(targetUserProducts, products);
=======
        scores[userId] = calculateSimilarity(targetUserProducts, products);
>>>>>>> origin/main
    }

    return scores;
}
<<<<<<< HEAD

std::vector<int>
RecommendationEngine::findRelevantUsers(
=======
std::vector<int> RecommendationEngine::findRelevantUsers(
>>>>>>> origin/main
    const std::unordered_map<int, int>& similarityScores,
    int currentUserId,
    int targetProductId,
    const std::unordered_map<int, std::unordered_set<int>>& userProducts
) {
    std::vector<int> relevantUsers;

    for (const auto& userScore : similarityScores) {
        int userId = userScore.first;
        int score = userScore.second;

<<<<<<< HEAD
        // Skip current user
=======
>>>>>>> origin/main
        if (userId == currentUserId) {
            continue;
        }

<<<<<<< HEAD
        // Skip users with no similarity
=======
>>>>>>> origin/main
        if (score <= 0) {
            continue;
        }

        auto userProductsEntry = userProducts.find(userId);
<<<<<<< HEAD

=======
>>>>>>> origin/main
        if (userProductsEntry == userProducts.end()) {
            continue;
        }

<<<<<<< HEAD
        const std::unordered_set<int>& products =
            userProductsEntry->second;

        // Keep only users who watched the target product
=======
        const std::unordered_set<int>& products = userProductsEntry->second;
>>>>>>> origin/main
        if (products.count(targetProductId) > 0) {
            relevantUsers.push_back(userId);
        }
    }

    return relevantUsers;
}
<<<<<<< HEAD

=======
>>>>>>> origin/main
std::unordered_map<int, int>
RecommendationEngine::aggregateProductScores(
    const std::unordered_map<int, int>& similarUsersScores,
    const std::unordered_map<int, std::unordered_set<int>>& userProducts
) {
    std::unordered_map<int, int> productScores;

<<<<<<< HEAD
    // Aggregate recommendation scores from similar users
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

=======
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
>>>>>>> origin/main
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
<<<<<<< HEAD

=======
>>>>>>> origin/main
std::unordered_map<int, int>
RecommendationEngine::excludeWatchedProducts(
    const std::unordered_map<int, int>& productScores,
    const std::unordered_set<int>& currentUserProducts
) {
    std::unordered_map<int, int> filteredScores;

<<<<<<< HEAD
    // Remove products already watched by the current user
=======
>>>>>>> origin/main
    for (const auto& productScoreEntry : productScores) {
        int productId = productScoreEntry.first;
        int score = productScoreEntry.second;

        if (currentUserProducts.count(productId) == 0) {
            filteredScores[productId] = score;
        }
    }

    return filteredScores;
}
<<<<<<< HEAD

=======
>>>>>>> origin/main
std::vector<std::pair<int, int>>
RecommendationEngine::sortProductsByScore(
    const std::unordered_map<int, int>& productScores
) {
    std::vector<std::pair<int, int>> sortedProducts(
        productScores.begin(),
        productScores.end()
    );

<<<<<<< HEAD
    // Sort by descending score.
    // If scores are equal, sort by ascending product ID.
=======
>>>>>>> origin/main
    std::sort(
        sortedProducts.begin(),
        sortedProducts.end(),
        [](const std::pair<int, int>& firstProduct,
           const std::pair<int, int>& secondProduct) {
<<<<<<< HEAD

            if (firstProduct.second != secondProduct.second) {
                return firstProduct.second > secondProduct.second;
            }

            return firstProduct.first < secondProduct.first;
=======
            if (firstProduct.second != secondProduct.second) {
                return firstProduct.second > secondProduct.second;
}
    return firstProduct.first < secondProduct.first;
>>>>>>> origin/main
        }
    );

    return sortedProducts;
}
<<<<<<< HEAD

=======
>>>>>>> origin/main
std::vector<int>
RecommendationEngine::getTopProducts(
    const std::vector<std::pair<int, int>>& sortedProducts,
    int limit
) {
    std::vector<int> topProducts;

<<<<<<< HEAD
    for (int i = 0;
         i < limit && i < static_cast<int>(sortedProducts.size());
         i++) {

=======
    for (int i = 0; i < limit && i < static_cast<int>(sortedProducts.size()); i++) {
>>>>>>> origin/main
        topProducts.push_back(sortedProducts[i].first);
    }

    return topProducts;
}
<<<<<<< HEAD

=======
>>>>>>> origin/main
std::vector<int>
RecommendationEngine::recommendProducts(
    int currentUserId,
    int targetProductId,
    const std::unordered_map<int, std::unordered_set<int>>& userProducts
) {
    auto currentUserIt = userProducts.find(currentUserId);

<<<<<<< HEAD
    // Return empty recommendations if user does not exist
=======
>>>>>>> origin/main
    if (currentUserIt == userProducts.end()) {
        return {};
    }

<<<<<<< HEAD
    const std::unordered_set<int>& currentUserProducts =
        currentUserIt->second;

    // Calculate similarity scores for all users
    std::unordered_map<int, int> similarityScores =
        calculateSimilarityScores(
            currentUserProducts,
            userProducts
        );

    // Find users relevant to the target product
=======
    const std::unordered_set<int>& currentUserProducts = currentUserIt->second;

    std::unordered_map<int, int> similarityScores =
        calculateSimilarityScores(currentUserProducts, userProducts);

>>>>>>> origin/main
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

<<<<<<< HEAD
    // Aggregate recommendation scores
    std::unordered_map<int, int> productScores =
        aggregateProductScores(
            relevantUsersScores,
            userProducts
        );

    // Remove products already watched by the current user
    std::unordered_map<int, int> filteredScores =
        excludeWatchedProducts(
            productScores,
            currentUserProducts
        );

    // Do not recommend the target product itself
    filteredScores.erase(targetProductId);

    // Sort recommendations by score
    std::vector<std::pair<int, int>> sortedProducts =
        sortProductsByScore(filteredScores);

    // Return top 10 recommendations
    return getTopProducts(sortedProducts, 10);
}
=======
    std::unordered_map<int, int> productScores =
        aggregateProductScores(relevantUsersScores, userProducts);

    std::unordered_map<int, int> filteredScores =
        excludeWatchedProducts(productScores, currentUserProducts);

    filteredScores.erase(targetProductId);

    std::vector<std::pair<int, int>> sortedProducts =
        sortProductsByScore(filteredScores);

    return getTopProducts(sortedProducts, 10);
}

>>>>>>> origin/main
