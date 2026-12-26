# 3982. Sum of Integers with Maximum Digit Range

**Difficulty:** Easy · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/sum-of-integers-with-maximum-digit-range/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For each number, its digit range is its largest digit minus its smallest digit. Add up the numbers whose digit range equals the largest digit range found in the array.

## Idea

Extract digits with `% 10` and `/ 10` to get each number's range. Keep the best range seen so far and the sum of numbers that reach it: a strictly larger range restarts the sum, an equal one adds to it. One pass is enough.

## Steps

1. `best = -1`, `total = 0`.
2. For each `x`, compute its digit range `r`.
3. If `r > best`, set `best = r`, `total = x`; if `r == best`, add `x` to `total`.
4. Return `total`.

## Complexity

- **Time:** O(n · d) where d ≤ 6 is the number of digits.
- **Space:** O(1).
