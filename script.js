// Arrow function that returns a Promise for division
const divideNumbers = (num1, num2) => {
  return new Promise((resolve, reject) => {
    console.log(`Dividing ${num1} by ${num2}...`);

    // Check if the divisor is zero
    if (num2 === 0) {
      reject("Division by zero is not allowed.");
    } else {
      const result = num1 / num2;
      resolve(result);
    }
  });
};

// Dummy values for 5 test cases
const testCases = [
  [10, 2],   // Case 1: Standard division
  [10, 0],   // Case 2: Division by zero (Error)
  [25, 5],   // Case 3: Exact division
  [-15, 3],  // Case 4: Negative number division
  [7, 2]     // Case 5: Decimal result
];

// Async function to run all test cases in order
const runTests = async () => {
  for (const [a, b] of testCases) {
    try {
      const result = await divideNumbers(a, b);
      console.log(`Result: ${result}\n`);
    } catch (error) {
      console.log(`Error: ${error}\n`);
    }
  }
};

runTests();