// STAR PATTERNS COLLECTION
// ========================

// Right Triangle
function rightTriangle(n) {
  console.log("\nRight Triangle:");
  for (let i = 1; i <= n; i++) {
    console.log("*".repeat(i));
  }
}

// Inverted Right Triangle
function invertedRightTriangle(n) {
  console.log("\nInverted Right Triangle:");
  for (let i = n; i >= 1; i--) {
    console.log("*".repeat(i));
  }
}

// Pyramid
function pyramid(n) {
  console.log("\nPyramid:");
  for (let i = 1; i <= n; i++) {
    console.log(" ".repeat(n - i) + "*".repeat(2 * i - 1));
  }
}

// Inverted Pyramid
function invertedPyramid(n) {
  console.log("\nInverted Pyramid:");
  for (let i = n; i >= 1; i--) {
    console.log(" ".repeat(n - i) + "*".repeat(2 * i - 1));
  }
}

// Diamond
function diamond(n) {
  console.log("\nDiamond:");
  for (let i = 1; i <= n; i++) {
    console.log(" ".repeat(n - i) + "*".repeat(2 * i - 1));
  }
  for (let i = n - 1; i >= 1; i--) {
    console.log(" ".repeat(n - i) + "*".repeat(2 * i - 1));
  }
}

// Square
function square(n) {
  console.log("\nSquare:");
  for (let i = 1; i <= n; i++) {
    console.log("* ".repeat(n));
  }
}

// Left-Aligned Triangle
function leftAlignedTriangle(n) {
  console.log("\nLeft-Aligned Triangle:");
  for (let i = 1; i <= n; i++) {
    console.log(" ".repeat(n - i) + "*".repeat(i));
  }
}

// Inverted Left-Aligned Triangle
function invertedLeftAlignedTriangle(n) {
  console.log("\nInverted Left-Aligned Triangle:");
  for (let i = n; i >= 1; i--) {
    console.log(" ".repeat(n - i) + "*".repeat(i));
  }
}

// Hourglass
function hourglass(n) {
  console.log("\nHourglass:");
  for (let i = n; i >= 1; i--) {
    console.log(" ".repeat(n - i) + "*".repeat(2 * i - 1));
  }
  for (let i = 2; i <= n; i++) {
    console.log(" ".repeat(n - i) + "*".repeat(2 * i - 1));
  }
}

// Hollow Square
function hollowSquare(n) {
  console.log("\nHollow Square:");
  for (let i = 1; i <= n; i++) {
    if (i === 1 || i === n) {
      console.log("* ".repeat(n));
    } else {
      console.log("*" + " ".repeat(2 * n - 3) + "*");
    }
  }
}

// Heart
function heart(n) {
  console.log("\nHeart:");
  for (let i = n/2; i <= n; i+=2) {
    // space before left lobe
    for (let j = 1; j < n-i; j+=2) {
      process.stdout.write(" ");
    }
    // left lobe
    for (let j = 1; j <= i; j++) {
      process.stdout.write("*");
    }
    // space between lobes
    for (let j = 1; j <= n-i; j++) {
      process.stdout.write(" ");
    }
    // right lobe
    for (let j = 1; j <= i; j++) {
      process.stdout.write("*");
    }
    console.log();
  }

  // lower triangle part
  for (let i = n; i >= 1; i--) {
    for (let j = i; j < n; j++) {
      process.stdout.write(" ");
    }
    for (let j = 1; j <= (i*2)-1; j++) {
      process.stdout.write("*");
    }
    console.log();
  }
}

// ========================
// RUN ALL PATTERNS TOGETHER
// ========================
let n = 5;

rightTriangle(n);
invertedRightTriangle(n);
pyramid(n);
invertedPyramid(n);
diamond(n);
square(n);
leftAlignedTriangle(n);
invertedLeftAlignedTriangle(n);
hourglass(n);
hollowSquare(n);
heart(6); // heart works better with even number
