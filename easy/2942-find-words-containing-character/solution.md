# 2942. Find Words Containing Character

**Difficulty:** Easy · **Tags:** Array, String · [Problem on LeetCode](https://leetcode.com/problems/find-words-containing-character/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a list of words and one character, return the positions of the words that contain that character. Any order is accepted.

## Idea

There is nothing to optimise: check each word once with the language's built-in "contains" and keep its index when it matches.

## Steps

1. For each index `i`, if `words[i]` contains `x`, add `i` to the result.
2. Return the result.

## Complexity

- **Time:** O(total length of the words).
- **Space:** O(1) besides the output.
