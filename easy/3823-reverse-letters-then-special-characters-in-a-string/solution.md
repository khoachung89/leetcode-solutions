# 3823. Reverse Letters Then Special Characters in a String

**Difficulty:** Easy · **Tags:** Two Pointers, String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/reverse-letters-then-special-characters-in-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string mixes lowercase letters with a few symbols. Reverse the order of the letters among the letter positions, and separately reverse the order of the symbols among the symbol positions.

## Idea

The two reversals never touch each other's positions, so they can be done at the same time. Put the letters in one stack and the symbols in another. Walking the string again, each letter position takes the top of the letter stack and each symbol position the top of the symbol stack; popping from the top hands out each group in reverse order.

(The two-pointer version swaps from both ends while skipping the other type; it does the same job in place.)

## Steps

1. Push every letter onto `letters` and every other character onto `others`.
2. For each character of `s`, append `letters.pop()` if it is a letter, otherwise `others.pop()`.
3. Return the built string.

## Complexity

- **Time:** O(n).
- **Space:** O(n).
