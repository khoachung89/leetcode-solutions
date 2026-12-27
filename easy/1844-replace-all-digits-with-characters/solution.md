# 1844. Replace All Digits with Characters

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/replace-all-digits-with-characters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Letters sit at even positions and digits at odd positions. Replace every digit by the letter just before it moved forward in the alphabet by that digit, and return the new string.

## Idea

Each digit only depends on its left neighbour, which is always an original letter (letters are never changed), so a single left-to-right pass over the odd positions does it. Character arithmetic gives the shifted letter: `code(prev) + digit`.

## Steps

1. Copy the string into a mutable character array.
2. For every odd index `i`, set `chars[i]` to the character with code `code(chars[i-1]) + digit(chars[i])`.
3. Join the array back into a string.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the character array (strings are immutable).
