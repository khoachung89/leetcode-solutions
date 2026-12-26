# 1888. Minimum Number of Flips to Make the Binary String Alternating

**Difficulty:** Medium · **Tags:** String, Dynamic Programming, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-flips-to-make-the-binary-string-alternating/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A binary string allows two moves: take the first character and put it at the end (free), or flip one character (counted). Return the fewest flips needed to make the string alternate, so that no two neighbours are equal.

## Idea

Two observations remove the interaction between the moves:

1. Moving the front to the back any number of times only **rotates** the string, and rotations can be done before or after flips without changing what flips are needed (a flip travels with its character). So the question is: over all `n` rotations, what is the fewest flips to make the rotation alternating?
2. Every rotation of `s` is a window of length `n` inside `s + s`. Sliding that window costs O(1) per step if we keep a running count.

For a window, flips needed = number of positions that differ from `"0101..."` or from `"1010..."`, whichever is smaller. Compare against a pattern aligned to **absolute** positions in `s + s` (position `i` should be `i % 2`). A window then matches one of the two alternating strings, and the count for the other one is simply `n - mismatch`. So one counter, updated as a character enters and another leaves, covers both patterns.

When `n` is even every rotation leads to the same answer, but the general code needs no special case.

## Steps

1. Let `t = s + s`, `mismatch = 0`, `best = n`.
2. For `i` from 0 to `2n - 1`: add 1 if `t[i] != i % 2`; if `i >= n`, subtract 1 if `t[i - n] != (i - n) % 2`.
3. Once `i >= n - 1`, set `best = min(best, mismatch, n - mismatch)`.
4. Return `best`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for `s + s` (index modulo `n` would make it O(1)).
