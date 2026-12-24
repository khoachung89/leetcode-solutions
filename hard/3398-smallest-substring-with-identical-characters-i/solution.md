# 3398. Smallest Substring With Identical Characters I

**Difficulty:** Hard · **Tags:** Array, Binary Search, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/smallest-substring-with-identical-characters-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A binary string (length up to 1000) may have at most `numOps` characters flipped. Minimise the length of the longest block of equal consecutive characters.

## Idea

If a longest block of `m` is reachable, so is any larger `m`, so binary search the answer and ask: how many flips are needed so that no block is longer than `m`?

- For `m >= 2` each maximal run is handled on its own. A run of length `L` needs `floor(L / (m + 1))` flips: flip every `(m + 1)`-th character. With `m >= 2` those flips can always be kept strictly inside the run (if the last one would hit the run's end, shift it one step left), so a flipped character never touches a neighbouring run. Summing over the runs gives the cost.
- For `m = 1` that formula breaks: flipping the last character of an even run would merge it with the next run. But `m = 1` simply means the string alternates, so the cost is the number of mismatches against `0101...` or against `1010...`, whichever is smaller.

## Steps

1. Split `s` into run lengths.
2. Binary search `m` in `1 .. n` with the feasibility test above.
3. Return the smallest feasible `m`.

## Complexity

- **Time:** O(n log n).
- **Space:** O(n) for the runs.
