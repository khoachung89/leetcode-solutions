# 453. Minimum Moves to Equal Array Elements

**Difficulty:** Medium · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/minimum-moves-to-equal-array-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One move adds 1 to all elements of the array except one. Find the smallest number of moves that makes all elements equal.

## Idea

Only the **differences** between elements matter for being equal. Adding 1 to `n - 1` elements changes the differences exactly as subtracting 1 from the single element left out would. So the problem is the same as: "one move lowers one element by 1; how many moves make everything equal?"

Lowering never helps an element below the minimum, so the best target is the minimum itself, and each element needs `x - min` moves. The answer is `sum(nums) - n * min`, computed as a sum of differences. A single difference can reach 2·10⁹, beyond 32-bit range, so C# adds in a `long` (the final answer fits in an `int`).

## Steps

1. Find the minimum `low`.
2. Return the sum of `x - low` over all elements.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
