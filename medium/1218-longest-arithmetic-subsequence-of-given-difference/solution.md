# 1218. Longest Arithmetic Subsequence of Given Difference

**Difficulty:** Medium · **Tags:** Array, Hash Table, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/longest-arithmetic-subsequence-of-given-difference/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick a subsequence (order kept, gaps allowed) in which every element is exactly `difference` more than the one before it, and report the greatest length such a subsequence can have.

## Idea

Because the step is fixed, a subsequence ending with value `x` can only be extended from one that ends with `x - difference`. So the state is simply "longest chain ending at this value", and only the most recent occurrence of each value matters: a later copy of a value always ends a chain at least as long as an earlier copy. A hash map keyed by value holds the whole DP.

## Steps

1. Keep a map `bestEnd` from value to the longest valid chain ending with that value so far.
2. For each `x` in order, set `bestEnd[x] = bestEnd[x - difference] + 1` (0 if the key is missing).
3. Track the largest value written; return it.

## Complexity

- **Time:** O(n), one map lookup and one write per element.
- **Space:** O(n) for the map.
