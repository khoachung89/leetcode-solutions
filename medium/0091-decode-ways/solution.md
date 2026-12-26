# 91. Decode Ways

**Difficulty:** Medium · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/decode-ways/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Letters A to Z are written as the numbers 1 to 26, glued together into a digit string. Count how many different ways a given digit string can be split back into letters. A piece may not have a leading zero, so `"06"` is not a letter, and a string that cannot be split at all has 0 ways.

## Idea

Look at how a valid split of the first `i + 1` digits can end:

- the last piece is the single digit `s[i]`, allowed when it is `1`-`9`; the rest is a split of the first `i` digits;
- the last piece is the pair `s[i-1] s[i]`, allowed when it reads `10`-`26`; the rest is a split of the first `i - 1` digits.

So `ways(i + 1) = [s[i] != '0'] · ways(i) + [10 <= pair <= 26] · ways(i - 1)`. It is the Fibonacci recurrence with gates, and only the last two values are needed. Zeros take care of themselves: a `0` can never stand alone, and it can only attach to a `1` or `2` before it.

## Steps

1. `prev2 = 1` (the empty prefix has one split), `prev1 = 1` if `s[0] != '0'` else `0`.
2. For each `i` from 1 to `n - 1`:
   - `cur = 0`; if `s[i] != '0'`, add `prev1`.
   - If the two-digit number `s[i-1..i]` is between 10 and 26, add `prev2`.
   - Shift: `prev2 = prev1`, `prev1 = cur`.
3. Return `prev1`.

Checking `>= 10` rules out pairs like `"06"` that start with zero.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
