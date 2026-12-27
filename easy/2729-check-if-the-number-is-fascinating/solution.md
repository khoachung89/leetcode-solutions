# 2729. Check if The Number is Fascinating

**Difficulty:** Easy · **Tags:** Hash Table, Math · [Problem on LeetCode](https://leetcode.com/problems/check-if-the-number-is-fascinating/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Write a three-digit number, then its double, then its triple, one after another. Decide whether the result uses each digit 1 through 9 exactly once and no zero.

## Idea
Just build the joined string and check it. "Each of nine digits once, nothing else" means: the string has length 9, contains no `'0'`, and has 9 distinct characters. Any repeat or zero breaks one of those conditions.

## Steps
1. `joined = str(n) + str(2n) + str(3n)`.
2. Return whether its length is 9, it has no `'0'`, and its characters are all distinct.

## Complexity
- **Time:** O(1): the string is at most 12 characters.
- **Space:** O(1).
