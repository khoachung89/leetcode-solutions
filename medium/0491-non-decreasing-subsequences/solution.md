# 491. Non-decreasing Subsequences

**Difficulty:** Medium · **Tags:** Array, Hash Table, Backtracking, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/non-decreasing-subsequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

List every distinct subsequence of the array that has at least two elements and never goes down. Any order is accepted.

## Idea

Build subsequences by backtracking: at each depth, choose the next element from the positions after the last chosen one, as long as it is not smaller than the last value. Duplicates appear when two equal values are chosen for the **same position** of the path from the same state. We cannot sort (order matters for subsequences), so each recursion level keeps its own set of values already used at that position and skips repeats.

## Steps

1. `backtrack(start)`: if the path has at least two values, record a copy.
2. Create an empty set `used` for this level.
3. For `i` from `start` on: skip if `nums[i]` is smaller than the path's last value or already in `used`. Otherwise add it to `used`, push it, recurse with `i + 1`, pop.
4. Call `backtrack(0)`.

## Complexity

- **Time:** O(2^n · n) in the worst case: up to 2^n subsequences, each copied in O(n).
- **Space:** O(n) for the recursion and path (plus the output).
