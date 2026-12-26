# 3582. Generate Tag for Video Caption

**Difficulty:** Easy · **Tags:** String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/generate-tag-for-video-caption/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Turn a caption into a hashtag: `#` followed by the words in camelCase (first word all lowercase, every later word starting with a capital letter and lowercase after it), keeping only English letters, and cut the result to at most 100 characters.

## Idea

Pure simulation. Split on spaces (several spaces in a row, or leading/trailing ones, give no words), normalise each word's case, glue them together after `#`, and truncate.

## Steps

1. Split the caption into non-empty words.
2. For each word keep only letters and lowercase it; for every word but the first, uppercase its first letter.
3. Join them after `#`.
4. Return the first 100 characters.

## Complexity

- **Time:** O(n).
- **Space:** O(n).
