// MATRIX PATTERN MASTER COLLECTION (JavaScript)

// 1. Simple Square Matrix
function squareMatrix(n) {
  let mat = [];
  for (let i = 0; i < n; i++) {
    let row = [];
    for (let j = 0; j < n; j++) {
      row.push(j + 1);
    }
    mat.push(row);
  }
  return mat;
}

// 2. Identity Matrix
function identityMatrix(n) {
  let mat = [];
  for (let i = 0; i < n; i++) {
    let row = [];
    for (let j = 0; j < n; j++) {
      row.push(i === j ? 1 : 0);
    }
    mat.push(row);
  }
  return mat;
}

// 3. Diagonal Pattern
function diagonalPattern(n) {
  let mat = [];
  for (let i = 0; i < n; i++) {
    let row = [];
    for (let j = 0; j < n; j++) {
      row.push(i + j + 1);
    }
    mat.push(row);
  }
  return mat;
}

// 4. Snake Pattern (row-wise)
function snakePattern(n) {
  let mat = [];
  let num = 1;
  for (let i = 0; i < n; i++) {
    let row = [];
    for (let j = 0; j < n; j++) {
      row.push(num++);
    }
    if (i % 2 === 1) row.reverse(); // reverse on odd rows
    mat.push(row);
  }
  return mat;
}

// 5. Spiral Matrix
function spiralMatrix(n) {
  let mat = Array.from({ length: n }, () => Array(n).fill(0));
  let top = 0, bottom = n - 1, left = 0, right = n - 1;
  let num = 1;

  while (top <= bottom && left <= right) {
    for (let i = left; i <= right; i++) mat[top][i] = num++;
    top++;
    for (let i = top; i <= bottom; i++) mat[i][right] = num++;
    right--;
    for (let i = right; i >= left; i--) mat[bottom][i] = num++;
    bottom--;
    for (let i = bottom; i >= top; i--) mat[i][left] = num++;
    left++;
  }
  return mat;
}

// 6. Reverse Number Filling
function reverseMatrix(n) {
  let mat = [];
  let num = n * n;
  for (let i = 0; i < n; i++) {
    let row = [];
    for (let j = 0; j < n; j++) {
      row.push(num--);
    }
    mat.push(row);
  }
  return mat;
}

// 7. Lower Triangular Matrix
function lowerTriangle(n) {
  let mat = [];
  for (let i = 0; i < n; i++) {
    let row = [];
    for (let j = 0; j < n; j++) {
      row.push(j <= i ? 1 : 0);
    }
    mat.push(row);
  }
  return mat;
}

// 8. Upper Triangular Matrix
function upperTriangle(n) {
  let mat = [];
  for (let i = 0; i < n; i++) {
    let row = [];
    for (let j = 0; j < n; j++) {
      row.push(j >= i ? 1 : 0);
    }
    mat.push(row);
  }
  return mat;
}

// 9. Zigzag Diagonal Fill
function zigzagDiagonal(n) {
  let mat = Array.from({ length: n }, () => Array(n).fill(0));
  let num = 1;

  for (let d = 0; d < 2 * n - 1; d++) {
    if (d % 2 === 0) {
      let i = d < n ? d : n - 1;
      let j = d - i;
      while (i >= 0 && j < n) mat[i--][j++] = num++;
    } else {
      let j = d < n ? d : n - 1;
      let i = d - j;
      while (j >= 0 && i < n) mat[i++][j--] = num++;
    }
  }
  return mat;
}

// UTILITY: Print Matrix
function printMatrix(mat) {
  mat.forEach(row => console.log(row.join(" ")));
  console.log("\n");
}

// DEMO
let n = 5;

console.log("Square Matrix:");
printMatrix(squareMatrix(n));

console.log("Identity Matrix:");
printMatrix(identityMatrix(n));

console.log("Diagonal Pattern:");
printMatrix(diagonalPattern(n));

console.log("Snake Pattern:");
printMatrix(snakePattern(n));

console.log("Spiral Matrix:");
printMatrix(spiralMatrix(n));

console.log("Reverse Matrix:");
printMatrix(reverseMatrix(n));

console.log("Lower Triangle:");
printMatrix(lowerTriangle(n));

console.log("Upper Triangle:");
printMatrix(upperTriangle(n));

console.log("Zigzag Diagonal:");
printMatrix(zigzagDiagonal(n));
