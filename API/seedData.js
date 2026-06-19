const crypto = require('crypto');

const seedData = () => {
const restaurants = [
        // 0 - 5 km range
        { id: crypto.randomUUID(), name: "Agadir Burger", description: "Premium burgers and American diner classics.", latitude: 32.0953, longitude: 34.7818, imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/47/Hamburger_%28black_bg%29.jpg", category: "Burgers" },
        { id: crypto.randomUUID(), name: "Japanika", description: "Fresh sushi and Asian fusion cuisine.", latitude: 32.0853, longitude: 34.8168, imageUrl: "https://upload.wikimedia.org/wikipedia/commons/6/60/Sushi_platter.jpg", category: "Sushi" },
        
        // 5 - 10 km range
        { id: crypto.randomUUID(), name: "Pizza Hut", description: "Pan pizzas, pastas, and breadsticks.", latitude: 32.1453, longitude: 34.7818, imageUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a3/Eq_it-na_pizza-margherita_sep2005_sml.jpg", category: "Pizza" },
        { id: crypto.randomUUID(), name: "Mexicana", description: "Authentic Mexican tacos and burritos.", latitude: 32.0093, longitude: 34.7818, imageUrl: "https://upload.wikimedia.org/wikipedia/commons/7/73/Tacos_de_carnitas_y_asada.jpg", category: "Mexican" },
        
        // 10 - 15 km range
        { id: crypto.randomUUID(), name: "Night Cookie", description: "Warm, freshly baked cookies delivered late.", latitude: 32.0853, longitude: 34.9118, imageUrl: "https://upload.wikimedia.org/wikipedia/commons/f/f1/2ChocolateChipCookies.jpg", category: "Desserts" },
        { id: crypto.randomUUID(), name: "Cafe Landwer", description: "Coffee, breakfasts, and Italian-style meals.", latitude: 32.2153, longitude: 34.7818, imageUrl: "https://upload.wikimedia.org/wikipedia/commons/1/15/A_Full_English_breakfast.jpg", category: "Breakfast" },
        
        // 15 - 20 km range
        { id: crypto.randomUUID(), name: "Anastasia", description: "100% Vegan cafe and healthy dining.", latitude: 31.9353, longitude: 34.7818, imageUrl: "https://upload.wikimedia.org/wikipedia/commons/5/52/Quinoa_salad.jpg", category: "Vegan" },
        { id: crypto.randomUUID(), name: "Rustico", description: "Traditional Italian pasta and wine.", latitude: 32.0853, longitude: 34.9818, imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/4d/Pasta_pomodoro.jpg", category: "Italian" },
        
        // 20 - 25 km range
        { id: crypto.randomUUID(), name: "Shawarma Bino", description: "Traditional Israeli street food and meats.", latitude: 32.2853, longitude: 34.7818, imageUrl: "https://upload.wikimedia.org/wikipedia/commons/3/32/Shawarma.jpg", category: "Street Food" },
        { id: crypto.randomUUID(), name: "Munnar", description: "Authentic Indian curries and naan.", latitude: 31.8653, longitude: 34.7818, imageUrl: "https://upload.wikimedia.org/wikipedia/commons/1/13/Chicken_Tikka_Masala.jpg", category: "Indian" },
        
        // 25 - 30 km range
        { id: crypto.randomUUID(), name: "Giraffe", description: "Modern noodle bar and Asian dishes.", latitude: 32.0853, longitude: 35.0768, imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/40/Pad_thai.jpg", category: "Asian" },
        { id: crypto.randomUUID(), name: "Green Life", description: "Organic bowls and protein shakes.", latitude: 32.3553, longitude: 34.7818, imageUrl: "https://upload.wikimedia.org/wikipedia/commons/f/f6/Acai_bowl.jpg", category: "Healthy" }
    ];

    const menuProfiles = {
        "Burgers": [
            { name: "Classic Cheeseburger", cat: "Mains", img: "https://upload.wikimedia.org/wikipedia/commons/4/47/Hamburger_%28black_bg%29.jpg" },
            { name: "Crispy French Fries", cat: "Sides", img: "https://upload.wikimedia.org/wikipedia/commons/8/83/French_Fries.jpg" },
            { name: "Coca Cola Zero", cat: "Beverages", img: "https://upload.wikimedia.org/wikipedia/commons/e/e8/15-09-26-Ralf_Roletschek-Matti-0186.jpg" }
        ],
        "Pizza": [
            { name: "Margherita Pizza", cat: "Mains", img: "https://upload.wikimedia.org/wikipedia/commons/a/a3/Eq_it-na_pizza-margherita_sep2005_sml.jpg" },
            { name: "Pepperoni Pizza", cat: "Mains", img: "https://upload.wikimedia.org/wikipedia/commons/d/d1/Pepperoni_pizza.jpg" },
            { name: "Garlic Bread", cat: "Starters", img: "https://upload.wikimedia.org/wikipedia/commons/6/62/Garlic_bread.jpg" }
        ],
        "Sushi": [
            { name: "Sushi Roll", cat: "Mains", img: "https://upload.wikimedia.org/wikipedia/commons/6/60/Sushi_platter.jpg" },
            { name: "Salmon Nigiri", cat: "Mains", img: "https://upload.wikimedia.org/wikipedia/commons/2/29/Nigiri_sushi_01.jpg" },
            { name: "Miso Soup", cat: "Soups", img: "https://upload.wikimedia.org/wikipedia/commons/3/36/Miso_soup_by_wallyg_in_NY.jpg" }
        ],
        "Desserts": [
            { name: "Chocolate Chip Cookie", cat: "Bakery", img: "https://upload.wikimedia.org/wikipedia/commons/f/f1/2ChocolateChipCookies.jpg" },
            { name: "Warm Brownie", cat: "Desserts", img: "https://upload.wikimedia.org/wikipedia/commons/6/68/Chocolatebrownie.JPG" },
            { name: "Vanilla Ice Cream", cat: "Desserts", img: "https://upload.wikimedia.org/wikipedia/commons/d/da/Strawberry_ice_cream_cone_%28cropped%29.jpg" }
        ],
        "Mexican": [
            { name: "Beef Tacos", cat: "Mains", img: "https://upload.wikimedia.org/wikipedia/commons/7/73/Tacos_de_carnitas_y_asada.jpg" },
            { name: "Chicken Burrito", cat: "Mains", img: "https://upload.wikimedia.org/wikipedia/commons/6/60/Burrito.JPG" },
            { name: "Nachos & Guacamole", cat: "Starters", img: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Nachos_with_cheese.jpg" }
        ],
        "Vegan": [
            { name: "Quinoa Salad Bowl", cat: "Salads", img: "https://upload.wikimedia.org/wikipedia/commons/5/52/Quinoa_salad.jpg" },
            { name: "Vegan Burger", cat: "Vegan Options", img: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Vegan_burger.jpg" },
            { name: "Green Smoothie", cat: "Beverages", img: "https://upload.wikimedia.org/wikipedia/commons/9/90/Smoothie.jpg" }
        ],
        "Breakfast": [
            { name: "Pancakes with Syrup", cat: "Desserts", img: "https://upload.wikimedia.org/wikipedia/commons/1/1e/Pancakes_with_berries_and_syrup.jpg" },
            { name: "Avocado Toast", cat: "Mains", img: "https://upload.wikimedia.org/wikipedia/commons/3/30/Avocado_toast.jpg" },
            { name: "Cappuccino", cat: "Beverages", img: "https://upload.wikimedia.org/wikipedia/commons/c/c8/Cappuccino_at_Sightglass_Coffee.jpg" }
        ],
        "Italian": [
            { name: "Spaghetti Pomodoro", cat: "Mains", img: "https://upload.wikimedia.org/wikipedia/commons/4/4d/Pasta_pomodoro.jpg" },
            { name: "Fettuccine Alfredo", cat: "Mains", img: "https://upload.wikimedia.org/wikipedia/commons/d/d4/Fettuccine_alfredo.jpg" },
            { name: "Caprese Salad", cat: "Salads", img: "https://upload.wikimedia.org/wikipedia/commons/9/93/Insalata_Caprese.jpg" }
        ],
        "Street Food": [
            { name: "Chicken Shawarma Pita", cat: "Mains", img: "https://upload.wikimedia.org/wikipedia/commons/3/32/Shawarma.jpg" },
            { name: "Falafel Plate", cat: "Vegan Options", img: "https://upload.wikimedia.org/wikipedia/commons/0/0e/Falafel_in_pita.jpg" }
        ],
        "Indian": [
            { name: "Chicken Tikka Masala", cat: "Mains", img: "https://upload.wikimedia.org/wikipedia/commons/1/13/Chicken_Tikka_Masala.jpg" },
            { name: "Garlic Naan", cat: "Sides", img: "https://upload.wikimedia.org/wikipedia/commons/6/6c/Naan_in_the_UK.jpg" },
            { name: "Samosas", cat: "Starters", img: "https://upload.wikimedia.org/wikipedia/commons/c/c8/Samosa.jpg" }
        ],
        "Asian": [
            { name: "Pad Thai Noodles", cat: "Mains", img: "https://upload.wikimedia.org/wikipedia/commons/4/40/Pad_thai.jpg" },
            { name: "Pork Dumplings", cat: "Starters", img: "https://upload.wikimedia.org/wikipedia/commons/8/80/Xiaolongbao.jpg" }
        ],
        "Healthy": [
            { name: "Acai Bowl", cat: "Desserts", img: "https://upload.wikimedia.org/wikipedia/commons/f/f6/Acai_bowl.jpg" },
            { name: "Grilled Chicken Salad", cat: "Salads", img: "https://upload.wikimedia.org/wikipedia/commons/8/85/Grilled_chicken_salad.jpg" }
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