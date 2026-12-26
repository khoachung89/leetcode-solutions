# 151. Reverse Words in a String

**Difficulty:** Medium · **Tags:** Two Pointers, String · [Problem on LeetCode](https://leetcode.com/problems/reverse-words-in-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a string of words separated by one or more spaces (possibly with spaces at either end), produce the words in the opposite order, joined by single spaces and with no leading or trailing space.

## Idea

Reading the string from right to left meets the words already in the order we want. Two indices are enough to cut out each word: skip the spaces, remember where the word ends, then walk left until the next space or the start of the string. Collect the words and join them with single spaces, which also takes care of repeated and surrounding spaces.

## Steps

1. Start `i` at the last character.
2. Move `i` left past spaces. If it falls off the start, stop.
3. Set `j = i` (end of the word) and move `i` left while the character is not a space.
4. The word is `s[i + 1 .. j]`; append it to the list.
5. Repeat, then join the list with single spaces.

## Complexity

- **Time:** O(n), every character is visited a constant number of times.
- **Space:** O(n) for the collected words and the result.
