# 97. Interleaving String

**Difficulty:** Medium · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/interleaving-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a third string can be produced by shuffling two strings together like a deck of cards: every character of both is used once, and each string keeps its own character order. The follow-up asks for O(len(s2)) extra memory.

## Idea

Greedy choice fails when the next character of `s3` matches the next character of both `s1` and `s2`; either might be right. So consider prefixes: let `ok(i, j)` say whether the first `i` characters of `s1` and the first `j` of `s2` can form the first `i + j` characters of `s3`. The last of those characters, `s3[i+j-1]`, came either from `s1` or from `s2`:

`ok(i, j) = (ok(i-1, j) and s1[i-1] == s3[i+j-1]) or (ok(i, j-1) and s2[j-1] == s3[i+j-1])`,

with `ok(0, 0) = true`. The answer is `ok(m, n)`. If the lengths do not add up, the answer is false right away.

Row `i` only needs row `i - 1` and the cell to its left in row `i`, so one array of size `n + 1` updated left to right is enough: before writing `ok[j]` it still holds row `i - 1`, and `ok[j - 1]` already holds row `i`.

## Steps

1. If `len(s1) + len(s2) != len(s3)`, return false.
2. `ok = [false] * (n + 1)`.
3. For `i = 0..m`, for `j = 0..n`:
   - `(0, 0)`: set `ok[0] = true`.
   - Otherwise with `c = s3[i+j-1]`: `ok[j] = (i > 0 and ok[j] and s1[i-1] == c) or (j > 0 and ok[j-1] and s2[j-1] == c)`.
4. Return `ok[n]`.

## Complexity

- **Time:** O(m · n).
- **Space:** O(n) (iterate over the shorter string as `s2` to get O(min(m, n))).
