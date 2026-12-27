# 2490. Circular Sentence

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/circular-sentence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Words are separated by single spaces. Decide whether every word ends with the letter the next word starts with, the last word wrapping around to the first. Upper and lower case count as different letters.

## Idea

Each word boundary is a space, and the two letters to compare sit right beside it. The wrap-around boundary compares the very first and very last characters of the whole sentence. No splitting is needed.

## Steps

1. If the first and last characters differ, return false.
2. For every space at index `i`, compare `sentence[i - 1]` and `sentence[i + 1]`; return false if they differ.
3. Otherwise return true.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
