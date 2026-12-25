# 4063. Longest Subarray Divisible by K with At Most One Negation I

**Difficulty:** Medium · **Tags:** Array, Hash Table, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Find the longest subarray whose sum is a multiple of `k`, either as it is or after flipping the sign of one of its own elements.

## Idea
Flipping `x` changes the sum `S` into `S - 2x`. So a subarray is valid when `S mod k` is 0 or equals `2x mod k` for some element `x` inside it. With `n <= 1000` we can afford every left end: extend the right end one step at a time, keep the running sum and a set of the residues `2x mod k` seen so far, and test the condition in O(1).

## Steps
1. For each left end, reset the running sum and the residue set.
2. For each right end, add `nums[right]` to the sum and `2 * nums[right] mod k` to the set.
3. If `sum mod k` is 0 or is in the set, the window is valid; update the best length.

Use a non-negative modulo, since values may be negative.

## Complexity
- **Time:** O(n^2) set operations.
- **Space:** O(n) for the set.
