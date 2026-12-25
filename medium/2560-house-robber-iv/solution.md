# 2560. House Robber IV

**Difficulty:** Medium · **Tags:** Array, Binary Search, Dynamic Programming, Greedy · [Problem on LeetCode](https://leetcode.com/problems/house-robber-iv/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Choose at least `k` houses from a row with no two chosen houses next to each other. The cost of a choice is the largest value among the chosen houses; find the smallest possible cost.

## Idea

Minimising a maximum is a classic sign for **binary search on the answer**. Fix a cap `c` and ask: can we pick `k` non-adjacent houses whose values are all at most `c`? If `c` works, every larger cap works too, so the answers form a monotone yes/no line.

The check is greedy: scan left to right and take a house whenever it is affordable, then skip its neighbour. Taking the earliest affordable house never hurts, because it blocks at most the next house, and any other solution's first pick can be swapped for this one without reducing the count.

The answer is always one of the values in the array, so searching between the minimum and maximum value is enough.

## Steps

1. `lo = min(nums)`, `hi = max(nums)`.
2. While `lo < hi`: let `mid` be the middle; if the greedy check with cap `mid` reaches `k` houses, set `hi = mid`, else `lo = mid + 1`.
3. Return `lo`.

## Complexity

- **Time:** O(n log M), where M is the largest value: each of the log M checks scans the array once.
- **Space:** O(1) extra.
