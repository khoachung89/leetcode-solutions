# 2381. Shifting Letters II

**Difficulty:** Medium · **Tags:** Array, String, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/shifting-letters-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Apply a list of range operations to a lowercase string, each moving every letter in an index range one step forward or backward in the alphabet (wrapping around), and return the final string.

## Idea

Applying each range letter by letter costs O(n) per operation. Instead record each operation in a difference array: `+1` (or `-1`) at its start and the opposite at one past its end. A running prefix sum over that array then gives the net shift of every position in one pass. Reduce it modulo 26, taking care that the result is non-negative.

## Steps

1. Make `diff` of size `n + 1` filled with zeros.
2. For each `[start, end, direction]`, let `delta` be `+1` for forward and `-1` for backward; add `delta` at `start` and subtract it at `end + 1`.
3. Walk the string keeping a running sum `run`; position `i` becomes the letter `(c - 'a' + run) mod 26`, normalised to 0..25.

## Complexity

- **Time:** O(n + m) for `m` operations.
- **Space:** O(n).
