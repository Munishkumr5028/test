/*
 Munish's JS Interview Practice — 2–3 methods each
 -------------------------------------------------
 How to use: Run this file with Node (node main.js) and scroll the console.
 Each problem shows multiple approaches + quick notes.
*/

// =============== 1) Reverse a String =====================
// Method 1: Built-ins (split + reverse + join)
function reverseString1(str) {
  return str.split("").reverse().join("");
}
// Method 2: Manual loop (backwards)
function reverseString2(str) {
  let out = "";
  for (let i = str.length - 1; i >= 0; i--) out += str[i];
  return out;
}
// Method 3: Reduce
function reverseString3(str) {
  return [...str].reduce((acc, ch) => ch + acc, "");
}

// Demo
console.log("1) Reverse String:");
console.log(reverseString1("hello"));
console.log(reverseString2("hello"));
console.log(reverseString3("hello"));

// =============== 2) Palindrome Check =====================
// Helper: normalize (remove non-alphanumerics, lowercase)
function normalize(s) { return (s || "").toLowerCase().replace(/[^a-z0-9]/g, ""); }

// Method 1: Compare to reversed
function isPalindrome1(s) {
  const t = normalize(s);
  return t === t.split("").reverse().join("");
}
// Method 2: Two-pointer
function isPalindrome2(s) {
  const t = normalize(s);
  let l = 0, r = t.length - 1;
  while (l < r) {
    if (t[l] !== t[r]) return false;
    l++; r--;
  }
  return true;
}
// Method 3: Array.every
function isPalindrome3(s) {
  const t = normalize(s);
  return [...t].every((ch, i) => ch === t[t.length - 1 - i]);
}

console.log("\n2) Palindrome:");
console.log(isPalindrome1("racecar"), isPalindrome2("Race car"), isPalindrome3("hello"));

// =============== 3) Filter + Map + Reduce =================
const nums = [1,2,3,4,5,6,7,8,9,10];
// Example: even numbers then *2
const evensTimes2 = nums.filter(n => n % 2 === 0).map(n => n * 2);
console.log("\n3) Filter+Map (evens *2):", evensTimes2);

// Reduce to a single value
// Method A: Sum
const sum = nums.reduce((acc, n) => acc + n, 0);
// Method B: Max (also min similarly)
const maxByReduce = nums.reduce((acc, n) => n > acc ? n : acc, -Infinity);
const minByReduce = nums.reduce((acc, n) => n < acc ? n : acc, Infinity);
// Method C: Frequency map
const freq = ["a","b","a","c","b","a"].reduce((m, ch) => (m[ch] = (m[ch]||0)+1, m), {});
console.log("Sum:", sum, "Min:", minByReduce, "Max:", maxByReduce, "Freq:", freq);

// =============== 4) Find Min & Max ========================
const arr = [5, 3, 9, 1, 11, -2];
// Method 1: Math.min/Math.max with spread
const min1 = Math.min(...arr); const max1 = Math.max(...arr);
// Method 2: Reduce (already shown)
const min2 = arr.reduce((a,n)=> n<a?n:a, Infinity);
const max2 = arr.reduce((a,n)=> n>a?n:a, -Infinity);
// Method 3: Sort copy
const sorted = [...arr].sort((a,b)=>a-b); // O(n log n)
const min3 = sorted[0], max3 = sorted[sorted.length-1];
console.log("\n4) Min/Max:", {min1, max1, min2, max2, min3, max3});

// =============== 5) Anagrams ===============================
// Normalize by sorting letters
function canon(s){ return normalize(s).split("").sort().join(""); }
// Method 1: Sort & compare
function areAnagrams1(a,b){ return canon(a) === canon(b); }
// Method 2: Frequency map
function areAnagrams2(a,b){
  a = normalize(a); b = normalize(b);
  if (a.length !== b.length) return false;
  const m = {};
  for (const ch of a) m[ch] = (m[ch]||0)+1;
  for (const ch of b) { if(!m[ch]) return false; m[ch]--; }
  return true;
}
// Bonus: Group anagrams
function groupAnagrams(words){
  const map = new Map();
  for (const w of words){
    const key = canon(w);
    if(!map.has(key)) map.set(key, []);
    map.get(key).push(w);
  }
  return [...map.values()];
}
console.log("\n5) Anagrams:", areAnagrams1("listen","silent"), areAnagrams2("Dormitory","Dirty room!!"));
console.log("Group:", groupAnagrams(["eat","tea","tan","ate","nat","bat"]));

// =============== 6) Add/Remove Array Elements =============
let a = [1,2,3];
// In-place (mutating): push/pop/shift/unshift/splice
a.push(4);       // add at end
a.pop();         // remove end
a.unshift(0);    // add at start
a.shift();       // remove start
// splice: (start, deleteCount, ...items)
let b = [1,2,3,4];
b.splice(2, 1);          // remove 1 item at index 2 -> [1,2,4]
b.splice(2, 0, 99, 100); // insert at index 2 -> [1,2,99,100,4]

// Immutable (non-mutating): spread/slice/filter
const c = [1,2,3,4];
const addAtEnd = [...c, 5];
const addAtStart = [0, ...c];
const removeByValue = c.filter(x => x !== 3);
const removeByIndex = c.filter((_, i) => i !== 1);
const insertAt2 = [...c.slice(0,2), 99, ...c.slice(2)];
console.log("\n6) Add/Remove:", {a, b, addAtEnd, addAtStart, removeByValue, removeByIndex, insertAt2});

// =============== 7) split vs slice vs splice ==============
const s = "hello world";
console.log("\n7) split/slice/splice:");
console.log("split by space:", s.split(" ")); // ["hello","world"]
console.log("slice(0,5):", s.slice(0,5)); // 'hello' (non-mutating substring)
let d = [1,2,3,4,5];
console.log("splice remove 2 at 1:", d.splice(1,2), "| remaining:", d); // returns removed, mutates original

// =============== 8) Print Star & Number Triangles =========
// Right-angled triangle of '*'
function starTriangle(rows){
  let out = "";
  for (let i=1;i<=rows;i++) out += "*".repeat(i) + "\n";
  return out;
}
// Pyramid (centered)
function starPyramid(rows){
  let out = "";
  for (let i=1;i<=rows;i++){
    const spaces = " ".repeat(rows - i);
    const stars = "*".repeat(2*i - 1);
    out += spaces + stars + "\n";
  }
  return out;
}
// Number triangle
function numberTriangle(rows){
  let out = "";
  for (let i=1;i<=rows;i++){
    out += Array.from({length:i}, (_,k)=>k+1).join(" ") + "\n";
  }
  return out;
}
console.log("\n8) Star Triangle:\n" + starTriangle(5));
console.log("Pyramid:\n" + starPyramid(5));
console.log("Number Triangle:\n" + numberTriangle(5));

// =============== 9) Matrix Print (2D Array Ops) ===========
const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
// Method 1: Row-wise print
function printMatrix(m){
  for (const row of m) console.log(row.join(" "));
}
// Method 2: Transpose
function transpose(m){
  const R = m.length, C = m[0].length;
  const t = Array.from({length:C}, ()=>Array(R));
  for (let r=0;r<R;r++) for (let c=0;c<C;c++) t[c][r] = m[r][c];
  return t;
}
// Method 3: Spiral order (bonus)
function spiral(m){
  const res = [];
  let top=0, bottom=m.length-1, left=0, right=m[0].length-1;
  while (top<=bottom && left<=right){
    for (let c=left;c<=right;c++) res.push(m[top][c]); top++;
    for (let r=top;r<=bottom;r++) res.push(m[r][right]); right--;
    if (top<=bottom) for (let c=right;c>=left;c--) res.push(m[bottom][c]); bottom--;
    if (left<=right) for (let r=bottom;r>=top;r--) res.push(m[r][left]); left++;
  }
  return res;
}
console.log("\n9) Matrix Row-wise:");
printMatrix(matrix);
console.log("Transpose:", transpose(matrix));
console.log("Spiral:", spiral(matrix));

// =============== 10) Vowel Count / Extract ================
const vowelSet = new Set(["a","e","i","o","u"]);
// Method 1: Loop + Set
function countVowels1(s){
  s = (s||"").toLowerCase();
  let count = 0; const found = [];
  for (const ch of s) if (vowelSet.has(ch)) { count++; found.push(ch); }
  return {count, found};
}
// Method 2: Regex match
function countVowels2(s){
  const m = (s||"").match(/[aeiou]/gi);
  return {count: m ? m.length : 0, found: m || []};
}
console.log("\n10) Vowels:", countVowels1("Hello World"), countVowels2("JAVASCRIPT"));

// =============== 11) Prime Number =========================
// Method 1: Check single number primality (sqrt optimization)
function isPrime(n){
  if (n<=1) return false; if (n<=3) return true; if (n%2===0||n%3===0) return false;
  for (let i=5;i*i<=n;i+=6) if (n%i===0 || n%(i+2)===0) return false;
  return true;
}
// Method 2: List primes up to N (Sieve of Eratosthenes)
function sieve(N){
  const isPrime = Array(N+1).fill(true); isPrime[0]=isPrime[1]=false;
  for (let p=2;p*p<=N;p++) if (isPrime[p]) for (let j=p*p;j<=N;j+=p) isPrime[j]=false;
  return isPrime.map((v,i)=>v?i:null).filter(Boolean);
}
console.log("\n11) Prime:", isPrime(97), sieve(50));

// =============== 12) Fibonacci Series =====================
// Method 1: Iterative
function fibIter(n){
  const out = []; let a=0, b=1;
  for (let i=0;i<n;i++){ out.push(a); [a,b] = [b, a+b]; }
  return out;
}
// Method 2: Recursion + memo (for nth)
function fibNthMemo(){
  const memo = new Map([[0,0],[1,1]]);
  const f = (k)=>{
    if (memo.has(k)) return memo.get(k);
    const val = f(k-1) + f(k-2); memo.set(k, val); return val;
  };
  return f;
}
const fibNth = fibNthMemo();
// Method 3: Generator (infinite)
function* fibGen(){ let a=0,b=1; while(true){ yield a; [a,b] = [b, a+b]; } }
console.log("\n12) Fibonacci:", fibIter(10), "nth(20):", fibNth(20));
const g = fibGen(); console.log("Generator first 8:", Array.from({length:8},()=>g.next().value));

// =============== 13) Filter 'like' from Array & Objects ===
// Array of strings: filter by substring (case-insensitive)
function filterLikeStrings(arr, term){
  term = term.toLowerCase();
  return arr.filter(s => s.toLowerCase().includes(term));
}
// Array of objects: filter by key(s) containing term
function filterLikeObjects(arr, term, keys){
  term = term.toLowerCase();
  return arr.filter(obj => keys.some(k => String(obj[k]).toLowerCase().includes(term)));
}
const words = ["dream", "cream", "stream", "Sleep", "Dreamer"]; 
const items = [
  { id:1, name:"Dream Catcher", category:"decor" },
  { id:2, name:"Ice Cream", category:"food" },
  { id:3, name:"Stream Deck", category:"electronics" },
  { id:4, name:"Pillow", category:"home" },
];
console.log("\n13) Filter like (strings):", filterLikeStrings(words, "dream"));
console.log("Filter like (objects by name/category):", filterLikeObjects(items, "ream", ["name","category"]));

// =================== END ================================
