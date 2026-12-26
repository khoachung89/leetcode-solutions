# 1529. Minimum Suffix Flips

**Difficulty:** Medium · **Tags:** String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-suffix-flips/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A binary string starts as all zeros. One operation picks an index and inverts every bit from there to the end. Find the fewest operations that produce the binary string `target`.

## Idea
Read the string from the left. The first bit can only be changed by an operation at index 0, the second by operations at index 0 or 1, and so on. Once bits `0 .. i - 1` are right, an operation at index `i` is needed exactly when bit `i` currently differs from `target[i]`, and the current value at `i` equals `target[i - 1]` (it was just set, and everything after it moved together). So the answer is the number of positions where `target` differs from the bit before it, with an imaginary `'0'` before the first character.

## Steps
1. Set `current = '0'`, `flips = 0`.
2. For each character `c` of `target`: if `c != current`, add one flip and set `current = c`.
3. Return `flips`.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
