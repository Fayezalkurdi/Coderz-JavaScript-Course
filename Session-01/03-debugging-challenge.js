/*
Predictions before running the original code (five calls in order):
1. Qualified: the inner bonus variable does not change the outer bonus of 0.
   The total becomes the string "850", so total >= 60 is true.
2. Eliminated, then undefined: the total is "00" and neither rank condition
   passes. The function prints Eliminated but does not return a value.
3. Qualified: the total becomes "550" and the solved count is 3.
4. Qualified: the invalid range check cannot be true and the total is "1010".
5. Qualified: the total is "950" and the Qualified check runs first.

Actual console output from the original function:
Qualified
Eliminated
undefined
Qualified
Qualified
Qualified

All predictions match the original output.
*/

/*
Error 1 | Original line 03
Cause: The AND operator requires points to be below 0 and above 100 at once.
Effect: Out-of-range scores are accepted.
Correction: Use OR to reject either invalid range.
*/

/*
Error 2 | Original lines 04-07
Cause: let bonus = 5 declares a new block-scoped variable.
Effect: The outer bonus stays 0 even when hasBonus is true.
Correction: Assign 5 to the existing bonus variable.
*/

/*
Error 3 | Original line 08
Cause: pointsText is a string, so + concatenates instead of adding numbers.
Effect: The calculated total is incorrect, such as "850" instead of 90.
Correction: Add the numeric points variable to bonus.
*/

/*
Error 4 | Original line 09
Cause: OR allows either the score or solved count to qualify on its own.
Effect: Players can qualify without meeting both requirements.
Correction: Use AND between the two conditions.
*/

/*
Error 5 | Original lines 09-14
Cause: Qualified is checked before Finalist.
Effect: A finalist returns Qualified first and never reaches the higher rank.
Correction: Check Finalist before Qualified.
*/

/*
Error 6 | Original lines 15-16
Cause: console.log prints Eliminated instead of returning it.
Effect: The outer console.log also prints undefined.
Correction: Return "Eliminated" from the function.
*/

function classifyPlayer(pointsText, solved, hasBonus) {
    const points = Number(pointsText);
    if (points < 0 || points > 100) {
        return null;
    }

    let bonus = 0;
    if (hasBonus) {
        bonus = 5;
    }

    const total = points + bonus;
    if (total >= 90 && solved === 5) {
        return "Finalist";
    }
    if (total >= 60 && solved >= 3) {
        return "Qualified";
    }
    return "Eliminated";
}

// The five original calls, after correction.
console.log(classifyPlayer("85", 5, true));
console.log(classifyPlayer("0", 2, false));
console.log(classifyPlayer("55", 3, false));
console.log(classifyPlayer("101", 5, false));
console.log(classifyPlayer("95", 5, false));

// Remaining checks from the provided test table.
console.log(classifyPlayer("85", 5, false));
console.log(classifyPlayer("55", 3, true));
console.log(classifyPlayer("90", 4, false));
console.log(classifyPlayer("95", 2, false));
console.log(classifyPlayer("100", 5, true));
console.log(classifyPlayer("0", 0, false));
console.log(classifyPlayer("-1", 5, true));

// Exact qualification threshold: expected Qualified.
console.log(classifyPlayer("60", 3, false));
// Exact finalist threshold: expected Finalist.
console.log(classifyPlayer("90", 5, false));
// Below qualification threshold even with all problems solved: expected Eliminated.
console.log(classifyPlayer("54", 5, true));
