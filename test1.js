// Two Numbers Whose Sum is Closest to Zero

function closestToZero(arr) {
    arr.sort((a, b) => a - b);
    let left = 0, right = arr.length - 1;
    let closestSum = Infinity;
    let pair = [];

    while (left < right) {
        const sum = arr[left] + arr[right];
        if (Math.abs(sum) < Math.abs(closestSum) ||
            (Math.abs(sum) === Math.abs(closestSum) && Math.abs(arr[left] - arr[right]) < Math.abs(pair[0] - pair[1]))) {
            closestSum = sum;
            pair = [arr[left], arr[right]];
        }

        if (sum < 0) left++;
        else right--;
    }

    return pair;
}

// Example
const arr2 = [-3, 1, 4, -2, 2, -1, 0];
console.log(closestToZero(arr2));
