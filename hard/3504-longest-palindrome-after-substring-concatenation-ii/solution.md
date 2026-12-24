# 3504. Longest Palindrome After Substring Concatenation II

**Difficulty:** Hard · **Tags:** Two Pointers, String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/longest-palindrome-after-substring-concatenation-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Take any piece of `s` (possibly empty) and any piece of `t` (possibly empty), glue the `s` piece in front of the `t` piece, and report the longest palindrome you can build this way. Both strings have up to 1000 characters.

## Idea

Write the result as `X + Y` with `X` from `s` and `Y` from `t`. Whichever side is longer holds a palindrome in the middle, and the rest of the two sides mirror each other:

- If `X` is at least as long: `X = Z + P` where `P` is a palindrome and `Z` is `Y` reversed. `P` starts right after `Z` in `s`.
- If `Y` is longer: `Y = P + Z'` where `P` is a palindrome and `Z'` is `X` reversed. `P` ends right before `Z'` in `t`.

So we need two ingredients: for each pair `(i, j)`, how far a piece of `s` ending at `i` mirrors a piece of `t` starting at `j` (`s[i - p] == t[j + p]`), and the longest palindrome that starts at each index of `s` and ends at each index of `t`. The first is a longest-common-substring style DP: `d[i][j] = d[i - 1][j + 1] + 1` when `s[i] == t[j]`. The mirrored part contributes `2 * d[i][j]` and the palindrome in the middle is either the one starting at `i + 1` in `s` or the one ending at `j - 1` in `t`. Taking the full `d[i][j]` is always best because the middle palindrome's anchor does not depend on the mirror length; shorter mirrors are covered by other `(i, j)` pairs.

## Steps

1. Expand around every centre of `s` and of `t` to get `startS[i]` (longest palindrome starting at `i` in `s`) and `endT[j]` (longest ending at `j` in `t`).
2. Start the answer at the best palindrome inside `s` alone or `t` alone.
3. Fill `d[i][j]` row by row (keeping only the previous row); when `s[i] == t[j]` set `d = prev[j + 1] + 1`.
4. Update the answer with `2 * d + max(startS[i + 1], endT[j - 1])`.

## Complexity

- **Time:** O(n * m + n^2 + m^2).
- **Space:** O(n + m) with two rows.
