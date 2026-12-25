# 3871. Count Commas in Range II

**Difficulty:** Medium · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/count-commas-in-range-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Same as 3870: count all thousands-separator commas written when listing the integers 1 to `n`, but now `n` can be as large as 10^15, so the numbers cannot be visited one by one.

## Idea
Count by comma position rather than by number. The first comma (between the last group of three digits and the rest) appears in exactly the numbers `>= 1000`; the second in the numbers `>= 10^6`; the k-th in the numbers `>= 10^(3k)`. Each threshold `T <= n` therefore contributes `n - T + 1` commas, and there are at most five thresholds (`10^3` to `10^15`).

The total can reach about 4 * 10^15, so it needs a 64-bit integer (JavaScript numbers are exact up to 2^53, which is enough).

## Steps
1. `total = 0`, `threshold = 1000`.
2. While `threshold <= n`: `total += n - threshold + 1`, `threshold *= 1000`.
3. Return `total`.

## Complexity
- **Time:** O(log n), at most five iterations.
- **Space:** O(1).
