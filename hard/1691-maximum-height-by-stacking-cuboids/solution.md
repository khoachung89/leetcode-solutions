# 1691. Maximum Height by Stacking Cuboids

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-height-by-stacking-cuboids/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You may rotate each cuboid freely and stack some of them; a cuboid can sit on another only if each of its three dimensions is no larger than the one below. Find the tallest possible stack.

## Idea

Two observations turn this into a longest-increasing-subsequence style DP.

1. **Rotate so the longest side is the height.** Sort each cuboid's sides as `(a, b, c)` with `a <= b <= c`. If one cuboid fits on another in some orientation, it also fits when both are sorted this way (sorted dimensions dominate component-wise whenever any matching does), and using the longest side as height only adds height.
2. **Sort the list of cuboids.** After sorting the triples lexicographically, any cuboid that can go below another comes earlier or is equal, so every valid stack is a subsequence of the sorted list.

Then `dp[i]` is the tallest stack with cuboid `i` on top: `dp[i] = c_i + max(dp[j])` over earlier `j` whose three sides are all `<=` those of `i`.

## Steps

1. Sort each cuboid's dimensions, then sort the cuboids.
2. For each `i`, start `dp[i] = c_i`; for every `j < i` that fits under `i`, take `dp[j] + c_i` if larger.
3. Return the largest `dp[i]`.

## Complexity

- **Time:** O(n^2) for the DP (plus O(n log n) for sorting).
- **Space:** O(n).
