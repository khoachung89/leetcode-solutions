# 1374. Generate a String With Characters That Have Odd Counts

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/generate-a-string-with-characters-that-have-odd-counts/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Produce any string of exactly `n` lowercase letters in which each letter that appears does so an odd number of times. Any such string is accepted.

## Idea

Look only at the parity of `n`:

- If `n` is odd, a single letter repeated `n` times already works (`"aaaaaaa"` for `n = 7`).
- If `n` is even, one letter cannot fill it alone (its count would be even). Split it as `n - 1` copies of one letter (odd) plus `1` copy of another letter (odd): `"aaab"` for `n = 4`.

No counting or searching is needed; the answer is built directly.

## Steps

1. If `n` is odd, return `n` copies of `'a'`.
2. Otherwise return `n - 1` copies of `'a'` followed by one `'b'`.

## Complexity

- **Time:** O(n) to build the string.
- **Space:** O(1) besides the output.
