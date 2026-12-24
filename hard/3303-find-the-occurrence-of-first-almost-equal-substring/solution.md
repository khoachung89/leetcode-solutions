# 3303. Find the Occurrence of First Almost Equal Substring

**Difficulty:** Hard · **Tags:** String, String Matching, Knuth–Morris–Pratt Algorithm · [Problem on LeetCode](https://leetcode.com/problems/find-the-occurrence-of-first-almost-equal-substring/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the smallest index where a window of the text, as long as the pattern, differs from the pattern in at most one position. Return -1 if no window qualifies.

## Idea

A window `s[i .. i+m-1]` is almost equal to the pattern exactly when the part that matches from the left and the part that matches from the right together cover all but at most one character: `prefixMatch(i) + suffixMatch(i) >= m - 1`.

Both lengths come from the Z-function. On `pattern + sep + s`, the Z value at the position of `s[i]` is the longest common prefix of `s[i..]` and the pattern. On the reversed strings, the Z value at the position of reversed `s[i+m-1]` is the longest common suffix of `s[..i+m-1]` and the pattern. One linear pass then checks every window in O(1).

## Steps

1. Compute `z1 = Z(pattern + sep + s)`, so `z1[m + 1 + i]` is the prefix match at window `i`.
2. Compute `z2 = Z(rev(pattern) + sep + rev(s))`; the window ending at `i + m - 1` starts in the reversed text at `n - i - m`, so its suffix match is `z2[m + 1 + n - i - m]`.
3. Return the first `i` with `pre + suf >= m - 1`, or -1.

## Complexity

- **Time:** O(n + m), two Z-function passes and one scan.
- **Space:** O(n + m) for the concatenated strings and their Z arrays.
