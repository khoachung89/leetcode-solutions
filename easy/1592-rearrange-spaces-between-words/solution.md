# 1592. Rearrange Spaces Between Words

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/rearrange-spaces-between-words/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Keep the words of a string in order and the total number of spaces the same, but spread the spaces so every gap between words is equal and as wide as possible; any spaces left over go at the end.

## Idea

Only two numbers matter: how many spaces there are and how many words. With `w` words there are `w - 1` gaps, so each gap gets `spaces // (w - 1)` and the remainder trails. A single word has no gaps, so all spaces trail it.

## Steps

1. Count the spaces and split the text into its non-empty words.
2. If there is one word, return it followed by all the spaces.
3. Otherwise compute `gap` and `extra` with integer division and remainder by `w - 1`.
4. Join the words with `gap` spaces and append `extra` spaces.

## Complexity

- **Time:** O(n) for counting, splitting and joining.
- **Space:** O(n) for the words and the result.
