// Longest Palindromic Substring

function longestPalindrome(s) {
    if (!s) return "";

    function expand(left, right) {
        while (left >= 0 && right < s.length && s[left] === s[right]) {
            left--;
            right++;
        }
        return s.slice(left + 1, right);
    }

    let longest = "";

    for (let i = 0; i < s.length; i++) {
        let odd = expand(i, i);
        if (odd.length > longest.length) longest = odd;

        let even = expand(i, i + 1);
        if (even.length > longest.length) longest = even;
    }

    return longest;
}

// Example
const str = "babadramdashenddhhracecarmadam";
console.log(longestPalindrome(str));
