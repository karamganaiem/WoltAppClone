// A two-way dictionary to map UUID strings to Integers and vice versa
const stringToIntMap = new Map();
const intToStringMap = new Map();

// The auto-incrementing counter for the C++ server
let currentIntId = 1;

/**
 * Takes a UUID string. If it exists, returns the mapped integer.
 * If it is new, assigns a new integer, saves the mapping, and returns it.
 */
const getOrAssignIntId = (stringId) => {
    if (!stringToIntMap.has(stringId)) {
        stringToIntMap.set(stringId, currentIntId);
        intToStringMap.set(currentIntId, stringId);
        currentIntId++;
    }
    return stringToIntMap.get(stringId);
};

/**
 * Takes an integer from the C++ server and returns the original UUID string.
 * This will be crucial when you implement the GET /api/recommendations route.
 */
const getStringFromIntId = (intId) => {
    return intToStringMap.get(Number(intId)) || null;
};

module.exports = {
    getOrAssignIntId,
    getStringFromIntId
};