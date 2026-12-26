# 1422. Maximum Score After Splitting a String

**Difficulty:** Easy · **Tags:** String, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximum-score-after-splitting-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut a binary string into a non-empty left part and a non-empty right part. The score is the number of `'0'`s on the left plus the number of `'1'`s on the right. Return the best score over all cuts.

## Idea

Recounting both parts for every cut is O(n^2). Instead, start with every `'1'` on the right and move the cut one character at a time: the character that crosses to the left either adds a zero to the left count or removes a one from the right count. Each cut's score is then known in O(1). The cut must stop before the last character so the right part is never empty.

## Steps

1. `onesRight` = number of `'1'`s in `s`; `zerosLeft = 0`; `best = 0`.
2. For each index `i` from `0` to `n - 2`:
   - If `s[i] == '0'`, `zerosLeft += 1`; else `onesRight -= 1`.
   - `best = max(best, zerosLeft + onesRight)`.
3. Return `best`.

## Complexity

- **Time:** O(n), two passes.
- **Space:** O(1).
