# 1915. Number of Wonderful Substrings

**Difficulty:** Medium · **Tags:** Hash Table, String, Bit Manipulation, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/number-of-wonderful-substrings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
The string uses only the letters `a` to `j`. Count its non-empty substrings in which at most one letter occurs an odd number of times.

## Idea
Only the parity of each letter matters, and ten parities fit in a 10-bit mask. Let `P[i]` be the mask of the prefix of length `i`. The substring `(i, j]` has parity mask `P[i] xor P[j]`, so it is wonderful when `P[i] xor P[j]` is `0` or a single bit. While scanning, keep how many earlier prefixes produced each mask; for the current mask, the matching earlier prefixes are those with the same mask, plus those with one of its ten bits flipped.

## Steps
1. `count[0] = 1` for the empty prefix; `mask = 0`.
2. For each character, flip its bit in `mask`.
3. Add `count[mask]` (every letter even) and `count[mask xor (1 << j)]` for `j = 0..9` (only letter `j` odd).
4. Increment `count[mask]`.
5. Return the total. It can exceed 2^31 for long strings, so C# returns `long`.

## Complexity
- **Time:** O(10 · n).
- **Space:** O(2^10) for the counts.
