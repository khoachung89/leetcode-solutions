# 2129. Capitalize the Title

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/capitalize-the-title/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A title is a sequence of words separated by single spaces. Rewrite it so that short words (one or two letters) are entirely lowercase and every longer word starts with an uppercase letter followed by lowercase letters.

## Idea

Each word is handled on its own, so split on spaces, lowercase the whole word, and uppercase only its first letter when the word has at least three letters.

## Steps

1. Split the title on single spaces.
2. For each word, lowercase it; if its length is 3 or more, uppercase the first character.
3. Join the words back with single spaces.

## Complexity

- **Time:** O(n) for a title of length n.
- **Space:** O(n) for the rebuilt string.
