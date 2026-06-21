const crypto = require('crypto');

const seedData = () => {
    const restaurants = [
        // 0 - 5 km range
        { id: crypto.randomUUID(), name: "Agadir Burger", description: "Premium burgers and American diner classics.", latitude: 32.0953, longitude: 34.7818, imageUrl: "agadirBurger.jpg", category: "Burgers" },
        { id: crypto.randomUUID(), name: "Japanika", description: "Fresh sushi and Asian fusion cuisine.", latitude: 32.0853, longitude: 34.8168, imageUrl: "japanika.jpg", category: "Sushi" },
        
        // 5 - 10 km range
        { id: crypto.randomUUID(), name: "Pizza Hut", description: "Pan pizzas, pastas, and breadsticks.", latitude: 32.1453, longitude: 34.7818, imageUrl: "pizzahut.jpg", category: "Pizza" },
        { id: crypto.randomUUID(), name: "Mexicana", description: "Authentic Mexican tacos and burritos.", latitude: 32.0093, longitude: 34.7818, imageUrl: "mexicana.jpg", category: "Mexican" },
        
        // 10 - 20 km range
        { id: crypto.randomUUID(), name: "Rustico Cafe", description: "Cafe serving fresh breakfasts and pastries.", latitude: 32.0853, longitude: 34.9818, imageUrl: "rustico.jpg", category: "Breakfast" },
        { id: crypto.randomUUID(), name: "Night Cookie", description: "Warm, freshly baked cookies delivered late.", latitude: 32.0853, longitude: 34.9118, imageUrl: "nightcookie.jpg", category: "Desserts" }
    ];

    const menuProfiles = {
        "Burgers": [
            { name: "Classic Cheeseburger", cat: "Mains", img: "Cheeseburger.jpg" },
            { name: "Crispy French Fries", cat: "Sides", img: "fries.jpg" },
            { name: "Coca Cola", cat: "Beverages", img: "cocacola.jpg" }
        ],
        "Sushi": [
            { name: "Sushi Roll", cat: "Mains", img: "sushi.jpg" },
            { name: "Salmon Nigiri", cat: "Mains", img: "nigiri.jpg" },
            { name: "Coca Cola", cat: "Beverages", img: "cocacola.jpg" }
        ],
        "Pizza": [
            { name: "Margherita Pizza", cat: "Mains", img: "pizza.jpg" },
            { name: "Garlic Bread", cat: "Starters", img: "garlicbread.jpg" },
            { name: "Coca Cola", cat: "Beverages", img: "cocacola.jpg" }
        ],
        "Mexican": [
            { name: "Beef Tacos", cat: "Mains", img: "tacos.jpg" },
            { name: "Chicken Burrito", cat: "Mains", img: "burrito.jpg" },
            { name: "Coca Cola", cat: "Beverages", img: "cocacola.jpg" }
        ],
        "Breakfast": [
            { name: "Pancakes with Syrup", cat: "Mains", img: "pancakes.jpg" },
            { name: "Avocado Toast", cat: "Mains", img: "avocadotoast.jpg" },
            { name: "Coca Cola", cat: "Beverages", img: "cocacola.jpg" }
        ],
        "Desserts": [
            { name: "Chocolate Chip Cookie", cat: "Bakery", img: "cookie.jpg" },
            { name: "Warm Brownie", cat: "Desserts", img: "brownie.jpg" },
            { name: "Coca Cola", cat: "Beverages", img: "cocacola.jpg" }
        ]
    };

    const products = [];
    
    restaurants.forEach((rest) => {
        const menu = menuProfiles[rest.category];
        if (menu) {
            menu.forEach((item) => {
                products.push({
                    id: crypto.randomUUID(),
                    restaurantId: rest.id,
                    name: item.name,
                    description: `${item.name} prepared fresh daily.`,
                    price: Math.floor(Math.random() * 40) + 20,
                    imageUrl: item.img,
                    category: item.cat
                });
            });
        }
    });

    const adminUser = {
        id: crypto.randomUUID(),
        username: "admin",
        password: "password123",
        email: "admin@woltclone.com",
        phonenumber: "0501234567",
        profileImage: "",
        role: "admin",
        latitude: null,
        longitude: null
    };

    return { restaurants, products, users: [adminUser] };
};

module.exports = seedData;