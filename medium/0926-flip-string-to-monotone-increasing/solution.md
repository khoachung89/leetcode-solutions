# 926. Flip String to Monotone Increasing

**Difficulty:** Medium · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/flip-string-to-monotone-increasing/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A binary string is monotone increasing when it is some `0`s followed by some `1`s. Return the fewest single-character flips that make the given string monotone increasing.

## Idea

Process the string left to right and keep `flips`, the best cost for the prefix so far, and `ones`, the number of `1`s in it. A `1` added at the end of a monotone prefix keeps it monotone, so it costs nothing (it just raises `ones`). A `0` added at the end forces a choice: flip this `0` into a `1` (cost `flips + 1`), or make the whole prefix all zeros by flipping every `1` seen so far (cost `ones`). Take the cheaper one.

Equivalently, try every split point and count `1`s to the left plus `0`s to the right; the DP does the same in O(1) space.

## Steps

1. `ones = 0`, `flips = 0`.
2. For each character: if `1`, `ones += 1`; if `0`, `flips = min(flips + 1, ones)`.
3. Return `flips`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
