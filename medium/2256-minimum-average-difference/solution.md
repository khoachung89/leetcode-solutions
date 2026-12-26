# 2256. Minimum Average Difference

**Difficulty:** Medium · **Tags:** Array, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimum-average-difference/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every split point `i`, take the rounded-down average of the first `i + 1` numbers and of the remaining numbers (an empty remainder averages to 0), and measure how far apart the two averages are. Return the smallest index where that gap is minimal.

## Idea

Each average needs only a sum and a count. Keep a running prefix sum; the suffix sum is then `total - prefix`. One pass gives every gap in O(1), and a strict `<` comparison keeps the earliest index on ties.

The sums can reach about 10^10, so C# keeps them in `long`.

## Steps

1. Compute `total`.
2. Walk the array, adding each value to `prefix`.
3. Left average `prefix / (i + 1)`; right average `(total - prefix) / (n - i - 1)`, or 0 at the last index.
4. Keep the index with the smallest absolute difference (first one on ties).

## Complexity

- **Time:** O(n), two passes.
- **Space:** O(1).
