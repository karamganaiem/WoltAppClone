#ifndef USER_H
#define USER_H

#include <string>
#include <vector>
#include <unordered_set>

/**
 * @class User
 * @brief Represents a system user and tracks the unique products they have viewed.
 */
class User {
private:
    std::string userId;                             // Unique identifier for the user
    std::unordered_set<std::string> viewedProducts; // Fast-lookup set to guarantee unique product IDs

public:
    /**
     * @brief Initializes a new user.
     * 
     * @param id The unique string identifier for the user.
     */
    explicit User(const std::string& id);

    /**
     * @brief Retrieves the user's unique ID.
     * 
     * @return std::string The user's ID.
     */
    std::string getId() const;

    /**
     * @brief Returns a list of all products the user has viewed.
     * 
     * @return std::vector<std::string> A list of viewed product IDs.
     */
    std::vector<std::string> getProducts() const;

    /**
     * @brief Records a new product as viewed by the user.
     * 
     * @param productId The unique string ID of the product being viewed.
     */
    void addProduct(const std::string& productId);

    /**
     * @brief Checks if the user has already viewed a specific product.
     * 
     * @param productId The string ID of the product to check.
     * @return true if the user has viewed the product, false otherwise.
     */
    bool hasWatched(const std::string& productId) const;
};

#endif