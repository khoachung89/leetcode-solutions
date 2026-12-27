# 1859. Sorting the Sentence

**Difficulty:** Easy · **Tags:** String, Sorting, Bubble Sort · [Problem on LeetCode](https://leetcode.com/problems/sorting-the-sentence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A sentence of at most nine words was shuffled, and each word got its original 1-based position appended as a single digit. Rebuild the original sentence.

## Idea

No real sorting is needed: the digit at the end of each word says exactly where it belongs. Put each word, without its digit, straight into that slot of an array, then join the slots with spaces.

## Steps

1. Split the string on spaces.
2. For each word, read its last character as the position `p` and store the rest of the word in `result[p - 1]`.
3. Join `result` with single spaces.

## Complexity

- **Time:** O(L), where L is the length of the string.
- **Space:** O(L) for the words and the result.
