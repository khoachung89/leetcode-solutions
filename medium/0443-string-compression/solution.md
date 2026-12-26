# 443. String Compression

**Difficulty:** Medium · **Tags:** Two Pointers, String · [Problem on LeetCode](https://leetcode.com/problems/string-compression/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Compress an array of characters in place: each run of equal characters becomes the character, followed by the run length written as digits when the run is longer than one. Return the new length; the compressed form must sit at the front of the array, using O(1) extra space.

## Idea

Use two pointers. `read` scans a whole run; `write` puts its compressed form at the front. The compressed form of a run is never longer than the run itself (a run of length 1 becomes one char; a run of length L ≥ 2 becomes 1 + digits(L) ≤ L chars), so `write` never overtakes `read` and we never overwrite characters we still need to read.

## Steps

1. `read = write = 0`.
2. While `read < n`: remember `ch = chars[read]`, advance `read` to the end of the run.
3. Write `ch` at `write`; if the run length is above 1, write each digit of it.
4. Return `write`.

## Complexity

- **Time:** O(n).
- **Space:** O(1) extra (the digits of a count are at most 4 characters).
