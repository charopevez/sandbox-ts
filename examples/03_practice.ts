/**
 * Live Coding Practice — TypeScript version
 * Run: npm run practice   (or: npx tsx examples/03_practice.ts)
 */

// =============================================================
// 1. FIZZBUZZ
// =============================================================
function fizzBuzz(n: number): string[] {
  // YOUR CODE HERE
  return [];
}

// =============================================================
// 2. REVERSE STRING
// =============================================================
function reverseString(s: string): string {
  // YOUR CODE HERE
  return "";
}

// =============================================================
// 3. FIND DUPLICATES
// [1, 3, 5, 3, 1, 7] → [1, 3]
// =============================================================
function findDuplicates(nums: number[]): number[] {
  // YOUR CODE HERE
  return [];
}

// =============================================================
// 4. WORD FREQUENCY
// "the cat sat on the mat the cat" → { the: 3, cat: 2, ... }
// =============================================================
function wordFrequency(s: string): Record<string, number> {
  // YOUR CODE HERE
  return {};
}

// =============================================================
// 5. PALINDROME CHECK
// "racecar" → true
// "A man a plan a canal Panama" → true
// =============================================================
function isPalindrome(s: string): boolean {
  // YOUR CODE HERE
  return false;
}

// =============================================================
// 6. TWO SUM
// nums=[2,7,11,15], target=9 → [0, 1]
// =============================================================
function twoSum(nums: number[], target: number): [number, number] {
  // YOUR CODE HERE
  return [-1, -1];
}

// =============================================================
// 7. REMOVE DUPLICATES FROM SORTED ARRAY
// [1,1,2,3,3,3,4] → [1,2,3,4]
// =============================================================
function removeDuplicates(nums: number[]): number[] {
  // YOUR CODE HERE
  return [];
}

// =============================================================
// 8. FLATTEN NESTED ARRAY
// [[1,2],[3],[4,5,6]] → [1,2,3,4,5,6]
// =============================================================
function flattenArray(nested: number[][]): number[] {
  // YOUR CODE HERE
  return [];
}

// =============================================================
// 9. VALID BRACKETS
// "()[]{}" → true, "([)]" → false
// =============================================================
function isValidBrackets(s: string): boolean {
  // YOUR CODE HERE
  return false;
}

// =============================================================
// 10. MERGE TWO SORTED ARRAYS
// [1,3,5] + [2,4,6] → [1,2,3,4,5,6]
// =============================================================
function mergeSorted(a: number[], b: number[]): number[] {
  // YOUR CODE HERE
  return [];
}

// =============================================================
// TESTS
// =============================================================
console.log("=== TESTING YOUR SOLUTIONS ===\n");

const check = (name: string, pass: boolean) =>
  console.log(pass ? `✅ ${name}` : `❌ ${name}`);

const fb = fizzBuzz(15);
check("1. FizzBuzz", fb.length === 15 && fb[14] === "FizzBuzz" && fb[2] === "Fizz");

check("2. Reverse String", reverseString("hello") === "olleh");

check("3. Find Duplicates", findDuplicates([1, 3, 5, 3, 1, 7]).length === 2);

const wf = wordFrequency("the cat sat on the mat the cat");
check("4. Word Frequency", wf["the"] === 3 && wf["cat"] === 2);

check(
  "5. Palindrome",
  isPalindrome("racecar") &&
    !isPalindrome("hello") &&
    isPalindrome("A man a plan a canal Panama")
);

const [i, j] = twoSum([2, 7, 11, 15], 9);
check("6. Two Sum", i === 0 && j === 1);

const rd = removeDuplicates([1, 1, 2, 3, 3, 3, 4]);
check("7. Remove Duplicates", JSON.stringify(rd) === "[1,2,3,4]");

const fl = flattenArray([[1, 2], [3], [4, 5, 6]]);
check("8. Flatten", JSON.stringify(fl) === "[1,2,3,4,5,6]");

check(
  "9. Valid Brackets",
  isValidBrackets("()[]{}") &&
    !isValidBrackets("([)]") &&
    isValidBrackets("{[()]}")
);

const ms = mergeSorted([1, 3, 5], [2, 4, 6]);
check("10. Merge Sorted", JSON.stringify(ms) === "[1,2,3,4,5,6]");

console.log("\nDone! Check 03_solutions.ts for answers.");