# 3866. First Unique Even Element

**Difficulty:** Easy · **Tags:** Array, Hash Table, Counting · [Problem on LeetCode](https://leetcode.com/problems/first-unique-even-element/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the earliest even value in the array that occurs exactly once, or `-1` if there is none.

## Idea

"Occurs exactly once" is a global property, so we cannot decide it while reading the array the first time. Two passes solve it: first count how often each value occurs, then walk the array in order and return the first even value whose count is 1. The second pass in original order guarantees we return the earliest one.

## Steps

1. Build a frequency map of the values.
2. Scan the array; return the first `x` with `x % 2 == 0` and `freq[x] == 1`.
3. Return `-1` if none is found.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the map (O(1) with a 101-slot array, since values are at most 100).
