# 1324. Print Words Vertically

**Difficulty:** Medium · **Tags:** Array, String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/print-words-vertically/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Take the words of a sentence, write each one downwards in its own column (in sentence order), and return the rows read left to right. Short words leave spaces as gaps, but no row may end with a space.

## Idea

Row `i` of the output is simply "the `i`-th letter of every word", with a space when a word is shorter than `i + 1`. The number of rows is the length of the longest word. Trailing spaces only ever come from short words at the end, so trimming each row on the right fixes them, while spaces in the middle must stay as placeholders.

## Steps

1. Split the sentence into words and find the longest length `h`.
2. For each `i` in `0..h-1`, build a row by taking `word[i]` or a space for every word.
3. Strip the spaces at the right end of the row and add it to the result.

## Complexity

- **Time:** O(w * h), where w is the number of words and h the longest word length.
- **Space:** O(w * h) for the output.
