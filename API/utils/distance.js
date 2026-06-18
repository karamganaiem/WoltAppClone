// Calculates the distance between two coordinates using the Haversine formula
const calculateDistance = (
    userLatitude,
    userLongitude,
    restaurantLatitude,
    restaurantLongitude
) => {
    const R = 6371; // Earth radius in kilometers

    const dLat =
        (restaurantLatitude - userLatitude) * Math.PI / 180;

    const dLon =
        (restaurantLongitude - userLongitude) * Math.PI / 180;

    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(userLatitude * Math.PI / 180) *
        Math.cos(restaurantLatitude * Math.PI / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);

    const c =
        2 * Math.atan2(
            Math.sqrt(a),
            Math.sqrt(1 - a)
        );

    return R * c;
};

module.exports = {
    calculateDistance
};