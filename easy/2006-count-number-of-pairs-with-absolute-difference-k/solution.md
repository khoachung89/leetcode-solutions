# 2006. Count Number of Pairs With Absolute Difference K

**Difficulty:** Easy · **Tags:** Array, Hash Table, Counting · [Problem on LeetCode](https://leetcode.com/problems/count-number-of-pairs-with-absolute-difference-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the index pairs `i < j` whose values differ by exactly `k` in absolute value.

## Idea

When we stand on `x`, a partner that came earlier must equal `x - k` or `x + k`. If we keep a count of every value seen so far, both lookups take constant time, and each pair is counted exactly once (at its later index). Since `k >= 1`, the two lookups never refer to the same value.

## Steps

1. Keep a hash map from value to how often it has appeared so far.
2. For each `x`, add `count[x - k] + count[x + k]` to the answer.
3. Increment `count[x]`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the map (a 101-slot array also works given the small value range).
