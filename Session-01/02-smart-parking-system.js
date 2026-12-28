function calculateBaseFee(minutes) {
    if (minutes <= 15) {
        return 0;
    }

    let paidMinutes = minutes - 15;
    let rate = 2;
    let fee = 0;

    if (minutes > 75) {
        fee = 8;
        paidMinutes = minutes - 75;
        rate = 3;
    }

    // Charge for every started 15-minute block using the remainder.
    const remainder = paidMinutes % 15;
    let blocks = (paidMinutes - remainder) / 15;
    if (remainder > 0) {
        blocks++;
    }

    return fee + blocks * rate;
}

function calculateDiscount(fee, isMember, hasCoupon) {
    let discount = 0;
    if (isMember) {
        discount = fee * 0.25;
    }
    if (hasCoupon && 6 > discount) {
        discount = 6;
    }
    return discount;
}

function calculateParkingFee(minutes, isMember, hasCoupon) {
    if (minutes < 0) {
        return null;
    }

    let fee = calculateBaseFee(minutes);
    if (fee > 30) {
        fee = 30;
    }

    fee = fee - calculateDiscount(fee, isMember, hasCoupon);
    if (fee < 0) {
        return 0;
    }
    return fee;
}

console.log(calculateParkingFee(15, false, false));
console.log(calculateParkingFee(16, false, false));
console.log(calculateParkingFee(75, false, false));
console.log(calculateParkingFee(76, false, false));
console.log(calculateParkingFee(76, true, false));
console.log(calculateParkingFee(16, false, true));
console.log(calculateParkingFee(90, true, true));
console.log(calculateParkingFee(151, true, true));
console.log(calculateParkingFee(240, false, false));
console.log(calculateParkingFee(240, true, true));
console.log(calculateParkingFee(-10, true, false));
