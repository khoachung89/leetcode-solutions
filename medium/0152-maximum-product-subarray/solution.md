# 152. Maximum Product Subarray

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/maximum-product-subarray/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among all non-empty contiguous pieces of an integer array, find the largest product of the elements of a piece.

## Idea

Kadane's idea (best value of a subarray *ending at* the current index) works for products too, with one twist: multiplying by a negative number turns the smallest product into the largest and vice versa. So we keep two values for each position, the largest and the smallest product of a subarray ending there. A zero simply resets both, because the best subarray either stops before it or starts again at the next element (`max(x, ...)` handles that).

## Steps

1. Set `best`, `curMax` and `curMin` to the first element.
2. For each next element `x`: if `x` is negative, swap `curMax` and `curMin`.
3. `curMax = max(x, curMax * x)`, `curMin = min(x, curMin * x)`.
4. Update `best` with `curMax`.
5. Return `best`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
