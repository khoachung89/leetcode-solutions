# 1446. Consecutive Characters

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/consecutive-characters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the length of the longest block of one repeated letter standing side by side in a non-empty string.

## Idea

Scan once and keep the length of the run that ends at the current position: if the letter equals the previous one the run grows by one, otherwise a new run of length 1 starts. The answer is the largest run seen.

## Steps

1. Set `best = run = 1`.
2. For each index `i >= 1`, set `run = run + 1` if `s[i] == s[i-1]`, else `run = 1`.
3. Update `best` with `run`.
4. Return `best`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
