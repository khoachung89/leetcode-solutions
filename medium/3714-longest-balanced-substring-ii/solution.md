# 3714. Longest Balanced Substring II

**Difficulty:** Medium · **Tags:** Hash Table, String, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/longest-balanced-substring-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same definition as part I (every distinct letter in the substring occurs equally often), but the string now uses only the letters `a`, `b`, `c` and can be about `10^5` long, so the quadratic scan of part I is too slow.

## Idea

With only three letters, a balanced substring contains one, two or three distinct letters, and each case is a classic prefix-count trick:

- **One letter:** the longest run of the same letter.
- **Two letters `x`, `y`, no `z`:** the substring `(j, i]` has equal `x` and `y` counts when `cx - cy` is the same at prefixes `j` and `i`, and contains no `z` when `cz` is the same too. So remember, for each pair `(cx - cy, cz)`, the first prefix where it appeared; equal keys give a candidate `i - first`. Do this for the three pairs of letters.
- **All three letters:** counts are equal when both `ca - cb` and `cb - cc` match at the two prefixes; same first-occurrence map.

Equal keys with a non-empty gap automatically mean the letters involved really occur (equal counts that are not all zero), so every candidate is a genuine balanced substring of that kind, and every balanced substring is caught by exactly the case that matches its set of letters.

## Steps

1. Scan once for the longest run of one letter.
2. For each pair `(x, y)`: walk the prefixes with key `(cx - cy, cz)`, storing the first index of each key (key `(0, 0)` at index `-1`) and updating the answer when a key repeats.
3. Do the same with key `(ca - cb, cb - cc)` for three letters.
4. Return the best length.

## Complexity

- **Time:** O(n) (five linear passes with hash maps).
- **Space:** O(n) for the maps.
