# 2221. Find Triangular Sum of an Array

**Difficulty:** Medium · **Tags:** Array, Math, Simulation, Combinatorics, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/find-triangular-sum-of-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Starting from a row of digits, repeatedly replace the row by the sums of neighbouring pairs taken modulo 10, so the row loses one element each round. Return the single digit left at the end.

## Idea

The rules describe a Pascal-like triangle, and with at most 1000 elements simply running it is fast enough: about n²/2 additions. We can reuse one array: when computing position `i` of the new row we only read positions `i` and `i + 1` of the old row, and position `i + 1` has not been overwritten yet, so updating left to right in place is safe.

(The final digit also equals the sum of `C(n-1, i) * nums[i]` modulo 10, which can be computed in O(n) with Lucas's theorem modulo 2 and 5, but the simulation is simpler and fits the limits.)

## Steps

1. Copy `nums` into `row`.
2. For `length` from `n - 1` down to 1: for `i` in `0..length-1`, set `row[i] = (row[i] + row[i + 1]) % 10`.
3. Return `row[0]`.

## Complexity

- **Time:** O(n²).
- **Space:** O(n) for the copy (O(1) extra if the input may be modified).
