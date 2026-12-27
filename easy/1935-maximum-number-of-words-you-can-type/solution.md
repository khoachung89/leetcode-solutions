# 1935. Maximum Number of Words You Can Type

**Difficulty:** Easy · **Tags:** Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-words-you-can-type/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A sentence of lowercase words separated by single spaces is to be typed on a keyboard where some letter keys are broken. Count how many words of the sentence can be typed completely.

## Idea

A word is typeable exactly when it shares no letter with the broken set. Put the broken letters in a set (or a 26-entry boolean array) so each letter check is O(1), then test every word.

## Steps

1. Build the set of broken letters.
2. Split the text on spaces.
3. Count the words in which no character belongs to the set.

## Complexity

- **Time:** O(len(text) + len(brokenLetters)).
- **Space:** O(1) for the set (at most 26 letters), plus the split words.
