// Binary Search

function binarySearch(arr, target) {
    let left = 0, right = arr.length - 1;
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        
        if (arr[mid] === target) return mid;
        else if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    
    return -1;
}

// Example
const arr1 = [1, 3, 5, 7, 9];
const target = 7;
console.log("Index of the element:", binarySearch(arr1, target));
