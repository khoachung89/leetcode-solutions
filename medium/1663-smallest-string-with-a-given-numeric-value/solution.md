# 1663. Smallest String With A Given Numeric Value

**Difficulty:** Medium · **Tags:** String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/smallest-string-with-a-given-numeric-value/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Letters are worth 1 (`a`) through 26 (`z`). Build the lexicographically smallest lowercase string of length `n` whose letter values add up to `k` (a valid string always exists).

## Idea

To be lexicographically small, the early positions should be as small as possible, which means the late positions should absorb as much value as they can. Start with `n` copies of `a` (using `n` of the budget), then walk from the right end and raise each letter by up to 25 (to `z`) until the remaining budget is zero. The first position that is not `z` gets just the leftover, and everything before it stays `a`.

## Steps

1. Fill an array of `n` characters with `a` and set `k -= n`.
2. From the last index leftwards, while `k > 0`: add `min(25, k)` to the letter there and subtract it from `k`.
3. Join the characters.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the output.
