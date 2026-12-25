# 2439. Minimize Maximum of Array

**Difficulty:** Medium · **Tags:** Array, Binary Search, Dynamic Programming, Greedy, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimize-maximum-of-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An operation takes one unit from a cell (not the first) and adds it to the cell on its left. Using any number of such moves on a non-negative array, make the largest value as small as possible and return that value.

## Idea

Units only ever travel left. So the first `i + 1` cells can never lose their combined total `prefix[i]`; they can only receive more. Whatever we do, some cell among them holds at least `ceil(prefix[i] / (i + 1))`, which is a lower bound for every `i`.

That bound is also reachable: scanning left to right, any cell above the target can push its excess to the left, where the earlier cells have room because their prefix average is at most the target. So the answer is simply the largest `ceil(prefix[i] / (i + 1))` over all prefixes. A binary search on the answer with a right-to-left greedy check also works, but the prefix formula is a single pass.

## Steps

1. Keep a running sum `prefix` (64-bit) and `best = 0`.
2. For each index `i`, add `nums[i]` to `prefix` and set `best = max(best, ceil(prefix / (i + 1)))`, computed as `(prefix + i) // (i + 1)`.
3. Return `best`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
