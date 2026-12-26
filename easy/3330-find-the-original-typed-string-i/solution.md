# 3330. Find the Original Typed String I

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/find-the-original-typed-string-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Someone may have held one key too long at most once, so one run of equal letters may be longer than intended. Count the different strings they might have meant to type.

## Idea

Either the word is exactly what was meant, or one run was stretched. A run of length `L` could really have been 1, 2, ..., `L - 1` letters long, which gives `L - 1` alternatives. Summed over runs, that is the number of positions whose letter equals the previous one.

## Steps

1. Start the count at 1 (nothing over-typed).
2. Add 1 for every index `i > 0` with `word[i] == word[i - 1]`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
