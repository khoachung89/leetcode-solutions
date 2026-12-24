# 1163. Last Substring in Lexicographical Order

**Difficulty:** Hard · **Tags:** Two Pointers, String, Lyndon Factorization · [Problem on LeetCode](https://leetcode.com/problems/last-substring-in-lexicographical-order/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among all substrings of a string, return the one that comes last in dictionary order.

## Idea

The answer is always a suffix: extending a substring to the end of the string never makes it smaller. So we look for the largest suffix.

Keep two candidate starts, `i` (best so far) and `j` (challenger), and the length `k` of their common prefix. When they first differ at offset `k`:

- if `s[i + k] < s[j + k]`, then every start `i + t` with `t <= k` loses to `j + t` (same prefix, then the same losing character), so the best start jumps to `max(i + k + 1, j)`;
- otherwise every start `j + t` with `t <= k` loses to `i + t`, so the challenger jumps to `j + k + 1`.

Each comparison either grows `k` or moves a pointer past `k + 1` positions, so the total work is linear. Comparing suffixes one by one would be O(n^2).

## Steps

1. `i = 0`, `j = 1`, `k = 0`.
2. While `j + k < n`:
   - equal characters: `k += 1`;
   - `s[i + k] < s[j + k]`: `i = max(i + k + 1, j)`, `j = i + 1`, `k = 0`;
   - otherwise: `j = j + k + 1`, `k = 0`.
3. Return `s[i:]`.

## Complexity

- **Time:** O(n), the pointers only move forward and every matched step is paid back by a jump.
- **Space:** O(1) besides the returned suffix.
