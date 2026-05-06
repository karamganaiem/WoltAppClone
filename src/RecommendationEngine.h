#pragma once

#include <unordered_set>
#include <unordered_map>
#include <vector>
#include <utility>

class RecommendationEngine {
public:
<<<<<<< HEAD
    /**
     * Calculates the similarity between two users based on the number
     * of products they have both watched.
     */
=======
>>>>>>> origin/main
    static int calculateSimilarity(
        const std::unordered_set<int>& userProducts,
        const std::unordered_set<int>& otherProducts
    );

<<<<<<< HEAD
    /**
     * Calculates a similarity score between the target user and every other user.
     * The returned map stores: userId -> similarity score.
     */
    static std::unordered_map<int, int> calculateSimilarityScores(
        const std::unordered_set<int>& targetUserProducts,
        const std::unordered_map<int, std::unordered_set<int>>& otherUsersProducts
    );

    /**
     * Finds users who are relevant for recommendation:
     * users with positive similarity who also watched the target product.
     */
    static std::vector<int> findRelevantUsers(
        const std::unordered_map<int, int>& similarityScores,
        int currentUserId,
        int targetProductId,
        const std::unordered_map<int, std::unordered_set<int>>& userProducts
    );

    /**
     * Aggregates recommendation scores for products watched by similar users.
     * Each product score is increased by the similarity score of the user who watched it.
     */
    static std::unordered_map<int, int> aggregateProductScores(
        const std::unordered_map<int, int>& similarUsersScores,
        const std::unordered_map<int, std::unordered_set<int>>& userProducts
    );

    /**
     * Finds all users who watched a specific product.
     */
    static std::vector<int> findUsersWhoWatchedProduct(
        int targetProductId,
        const std::unordered_map<int, std::unordered_set<int>>& userProducts
    );

    /**
     * Removes products that the current user has already watched
     * from the recommendation candidates.
     */
    static std::unordered_map<int, int> excludeWatchedProducts(
        const std::unordered_map<int, int>& productScores,
        const std::unordered_set<int>& currentUserProducts
    );

    /**
     * Sorts products by score in descending order.
     * If two products have the same score, they are sorted by product ID in ascending order.
     */
    static std::vector<std::pair<int, int>> sortProductsByScore(
        const std::unordered_map<int, int>& productScores
    );

    /**
     * Returns up to 'limit' product IDs from the sorted recommendation list.
     */
    static std::vector<int> getTopProducts(
        const std::vector<std::pair<int, int>>& sortedProducts,
        int limit
    );

    /**
     * Generates product recommendations for a user based on the target product
     * and the watched products of other users.
     */
    static std::vector<int> recommendProducts(
        int currentUserId,
        int targetProductId,
        const std::unordered_map<int, std::unordered_set<int>>& userProducts
    );
};
=======
static std::unordered_map<int, int> calculateSimilarityScores(
        const std::unordered_set<int>& targetUserProducts,
        const std::unordered_map<int, std::unordered_set<int>>& otherUsersProducts
    );
static std::vector<int> findRelevantUsers(
    const std::unordered_map<int, int>& similarityScores,
    int currentUserId,
    int targetProductId,
    const std::unordered_map<int, std::unordered_set<int>>& userProducts
);
static std::unordered_map<int, int> aggregateProductScores(
    const std::unordered_map<int, int>& similarUsersScores,
    const std::unordered_map<int, std::unordered_set<int>>& userProducts
);
static std::vector<int> findUsersWhoWatchedProduct(
    int targetProductId,
    const std::unordered_map<int, std::unordered_set<int>>& userProducts
);
static std::unordered_map<int, int> excludeWatchedProducts(
    const std::unordered_map<int, int>& productScores,
    const std::unordered_set<int>& currentUserProducts
);
static std::vector<std::pair<int, int>> sortProductsByScore(
    const std::unordered_map<int, int>& productScores
);
static std::vector<int> getTopProducts(
    const std::vector<std::pair<int, int>>& sortedProducts,
    int limit
);
static std::vector<int> recommendProducts(
    int currentUserId,
    int targetProductId,
    const std::unordered_map<int,
    std::unordered_set<int>>& userProducts
);
};

>>>>>>> origin/main
