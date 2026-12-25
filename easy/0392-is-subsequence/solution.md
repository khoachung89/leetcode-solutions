# 392. Is Subsequence

**Difficulty:** Easy · **Tags:** Two Pointers, String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/is-subsequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether the letters of `s` appear inside `t` in the same order, possibly with other letters between them.

## Idea

Greedy matching is safe: when the next needed letter of `s` shows up in `t`, take that earliest occurrence. Matching later could never help, because the earlier match leaves at least as much of `t` for the remaining letters.

## Steps

1. Pointer `i` on `s` starts at 0.
2. Scan `t`; whenever `t[j] == s[i]`, advance `i`.
3. Return whether `i` reached `len(s)`.

## Complexity

- **Time:** O(|t|).
- **Space:** O(1).

Follow-up (many `s` strings against one `t`): store the sorted index list of each letter in `t` and binary search for the next position, O(|s| log |t|) per query.
