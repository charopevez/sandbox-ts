/**
 * Solutions — DON'T LOOK until you've tried 03_practice.ts
 * Run: npm run solutions   (or: npx tsx examples/03_solutions.ts)
 */

// 1. FIZZBUZZ
function fizzBuzz(n: number): string[] {
  const result: string[] = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) result.push("FizzBuzz");
    else if (i % 3 === 0) result.push("Fizz");
    else if (i % 5 === 0) result.push("Buzz");
    else result.push(String(i));
  }
  return result;
}

// 2. REVERSE STRING
function reverseString(s: string): string {
  return [...s].reverse().join("");
}

// 3. FIND DUPLICATES
function findDuplicates(nums: number[]): number[] {
  const seen = new Set<number>();
  const dupes = new Set<number>();
  for (const n of nums) {
    if (seen.has(n)) dupes.add(n);
    seen.add(n);
  }
  return [...dupes];
}

// 4. WORD FREQUENCY
function wordFrequency(s: string): Record<string, number> {
  const freq: Record<string, number> = {};
  for (const w of s.toLowerCase().split(/\s+/)) {
    freq[w] = (freq[w] || 0) + 1;
  }
  return freq;
}

// 5. PALINDROME
function isPalindrome(s: string): boolean {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, "");
  return clean === [...clean].reverse().join("");
}

// 6. TWO SUM
function twoSum(nums: number[], target: number): [number, number] {
  const seen = new Map<number, number>(); // value → index
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (seen.has(complement)) {
      return [seen.get(complement)!, i];
    }
    seen.set(nums[i], i);
  }
  return [-1, -1];
}

// 7. REMOVE DUPLICATES FROM SORTED
function removeDuplicates(nums: number[]): number[] {
  if (nums.length === 0) return [];
  const result = [nums[0]];
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] !== nums[i - 1]) result.push(nums[i]);
  }
  return result;
}

// 8. FLATTEN
function flattenArray(nested: number[][]): number[] {
  return nested.flat();
  // or: return ([] as number[]).concat(...nested);
}

// 9. VALID BRACKETS
function isValidBrackets(s: string): boolean {
  const stack: string[] = [];
  const pairs: Record<string, string> = { ")": "(", "]": "[", "}": "{" };

  for (const ch of s) {
    if ("([{".includes(ch)) {
      stack.push(ch);
    } else if (pairs[ch]) {
      if (stack.pop() !== pairs[ch]) return false;
    }
  }
  return stack.length === 0;
}

// 10. MERGE SORTED
function mergeSorted(a: number[], b: number[]): number[] {
  const result: number[] = [];
  let i = 0,
    j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) result.push(a[i++]);
    else result.push(b[j++]);
  }
  while (i < a.length) result.push(a[i++]);
  while (j < b.length) result.push(b[j++]);
  return result;
}

// --- Run all ---
console.log("=== SOLUTIONS ===\n");
console.log("1. FizzBuzz:", fizzBuzz(15).join(" "));
console.log("2. Reverse:", reverseString("hello"));
console.log("3. Duplicates:", findDuplicates([1, 3, 5, 3, 1, 7]));
console.log("4. Frequency:", wordFrequency("the cat sat on the mat the cat"));
console.log("5. Palindrome 'racecar':", isPalindrome("racecar"));
console.log("6. Two Sum [2,7,11,15] target 9:", twoSum([2, 7, 11, 15], 9));
console.log("7. Remove dupes:", removeDuplicates([1, 1, 2, 3, 3, 3, 4]));
console.log("8. Flatten:", flattenArray([[1, 2], [3], [4, 5, 6]]));
console.log("9. Brackets '(){}':", isValidBrackets("()[]{}"));
console.log("10. Merge sorted:", mergeSorted([1, 3, 5], [2, 4, 6]));
console.log("\n✅ All done!");