# 3375. Minimum Operations to Make Array Values Equal to K

**Difficulty:** Easy · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-array-values-equal-to-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An operation picks a value `h` such that every entry larger than `h` has the same value, and lowers all those entries to `h`. Find the fewest operations that make every entry equal `k`, or `-1` if impossible.

## Idea

Values can only go down, so any entry below `k` makes the task impossible. Otherwise, an operation can only touch the current maximum value (all entries above `h` must be equal), so each step removes exactly one distinct value from the top: lower the maximum to the next distinct value, or to `k` at the end. The answer is therefore the number of distinct values strictly greater than `k`.

## Steps

1. If any entry is smaller than `k`, return `-1`.
2. Otherwise put the entries greater than `k` in a set.
3. Return the size of the set.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the set.
