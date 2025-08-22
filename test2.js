// Maximum Sum of Non-Adjacent Elements

function maxNonAdjacentSum(arr) {
    if (arr.length === 0) return 0;
    if (arr.length === 1) return arr[0];

    let incl = arr[0];
    let excl = 0;

    for (let i = 1; i < arr.length; i++) {
        const newExcl = Math.max(incl, excl);
        incl = excl + arr[i];
        excl = newExcl;
    }

    return Math.max(incl, excl);
}

// Example
const arr3 = [1, 2, 3, 4, 5];
console.log(maxNonAdjacentSum(arr3));
