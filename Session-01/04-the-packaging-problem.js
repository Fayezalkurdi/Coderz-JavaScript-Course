function minBoxes(items, largeBoxes, smallBoxes) {
    if (items === 0) {
        return 0;
    }

    // Start with the greatest possible number of full large boxes.
    let largeUsed = (items - items % 5) / 5;
    if (largeUsed > largeBoxes) {
        largeUsed = largeBoxes;
    }

    let remaining = items - largeUsed * 5;

    // Reducing the large count by 1 adds 5 items to the remainder.
    // Remainder 1 needs one fewer large box; remainder 2 needs two fewer.
    // This finds the largest count that leaves a multiple of 3.
    largeUsed = largeUsed - remaining % 3;
    if (largeUsed < 0) {
        return -1;
    }

    remaining = items - largeUsed * 5;
    const smallUsed = remaining / 3;
    if (smallUsed > smallBoxes) {
        return -1;
    }

    // Any other exact packing uses 3 fewer large boxes and 5 more small
    // boxes (2 more total). If small stock is insufficient here, using
    // fewer large boxes cannot help. Therefore this solution is minimal.
    return largeUsed + smallUsed;
}

console.log(minBoxes(11, 2, 2));
console.log(minBoxes(15, 3, 5));
console.log(minBoxes(7, 10, 10));
console.log(minBoxes(0, 2, 3));
console.log(minBoxes(12, 2, 4));
console.log(minBoxes(14, 3, 3));
console.log(minBoxes(19, 4, 3));
console.log(minBoxes(24, 4, 2));
console.log(minBoxes(25, 2, 6));
console.log(minBoxes(8, 0, 3));
console.log(minBoxes(30, 3, 6));
console.log(minBoxes(1000000, 199999, 5));

// Only large boxes are needed: expected 2.
console.log(minBoxes(10, 2, 0));
// Only small boxes are available: expected 3.
console.log(minBoxes(9, 0, 3));
// The available stock cannot hold the order: expected -1.
console.log(minBoxes(16, 2, 1));
