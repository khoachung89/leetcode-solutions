# 500. Keyboard Row

**Difficulty:** Easy · **Tags:** Array, Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/keyboard-row/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the words that can be typed using letters from only one row of a QWERTY keyboard, ignoring case. Any order is accepted.

## Idea

Build a table from each letter to its row number (0, 1 or 2). A word qualifies when all its lowercased letters map to the same row, that is, when the set of rows it uses has exactly one element.

## Steps

1. Map each letter of `qwertyuiop`, `asdfghjkl`, `zxcvbnm` to 0, 1, 2.
2. For each word, collect the rows of its lowercased letters.
3. Keep the word if exactly one row appears.

## Complexity

- **Time:** O(total number of letters).
- **Space:** O(1) for the table (26 letters), plus the output.
