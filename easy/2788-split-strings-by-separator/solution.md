# 2788. Split Strings by Separator

**Difficulty:** Easy · **Tags:** Array, String · [Problem on LeetCode](https://leetcode.com/problems/split-strings-by-separator/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut every string of the list at each occurrence of a given character, and return all the non-empty pieces, keeping their original order.

## Idea

The library split does the cutting. Two separators next to each other, or one at either end of a string, produce empty pieces; the only extra work is to skip those.

## Steps

1. For each word, split it at the separator.
2. Append every non-empty piece to the result, in order.

## Complexity

- **Time:** O(L), where L is the total length of all words.
- **Space:** O(L) for the pieces.
