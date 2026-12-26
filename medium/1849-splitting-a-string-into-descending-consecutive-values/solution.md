# 1849. Splitting a String Into Descending Consecutive Values

**Difficulty:** Medium · **Tags:** String, Backtracking, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/splitting-a-string-into-descending-consecutive-values/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a string of digits, decide whether it can be cut into at least two pieces whose numeric values (leading zeros allowed) go down by exactly 1 from each piece to the next.

## Idea

Only the first piece is a real choice: once its value `v` is fixed, the next piece must equal `v - 1`, the one after `v - 2`, and so on. So we try every proper prefix as the first piece and then check the rest greedily-with-backtracking: read digits until the value reaches the wanted number. Because more digits never make a value smaller, we can stop reading as soon as it exceeds the target. Leading zeros keep the value the same for a while, which is why several cut points can give the wanted value and backtracking is still needed.

A piece can have up to 19 digits, which overflows signed 64-bit integers, so JS/TS use `BigInt` and C# uses `decimal`.

## Steps

1. For each end `j` of the first piece (leaving at least one character), compute its value `first`.
2. Call `restFits(j + 1, first)`:
   - If the string is used up, succeed.
   - Otherwise read digits one by one into `val`; stop when `val > prev - 1`; whenever `val == prev - 1`, recurse from the next index with `val`.
3. Return true if any first piece works.

## Complexity

- **Time:** O(n^2) choices of first piece and cut, tiny for `n <= 20`.
- **Space:** O(n) recursion depth.
