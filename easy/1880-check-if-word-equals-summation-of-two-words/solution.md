# 1880. Check if Word Equals Summation of Two Words

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/check-if-word-equals-summation-of-two-words/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each letter from `'a'` to `'j'` stands for the digit equal to its position in the alphabet counted from 0. Reading a word letter by letter gives a decimal number. Decide whether the numbers of the first two words add up to the number of the third.

## Idea

Convert each word to its number with Horner's rule: start at 0 and for each letter do `v = v * 10 + digit`. Leading `'a'`s are leading zeros and vanish on their own. Words have at most 8 letters, so every value fits easily in an integer.

## Steps

1. Write a helper that turns a word into its number with `v = v * 10 + (ch - 'a')`.
2. Return whether `value(first) + value(second) == value(target)`.

## Complexity

- **Time:** O(L), the total length of the three words.
- **Space:** O(1).
