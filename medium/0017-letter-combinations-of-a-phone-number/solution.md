# 17. Letter Combinations of a Phone Number

**Difficulty:** Medium · **Tags:** Hash Table, String, Backtracking · [Problem on LeetCode](https://leetcode.com/problems/letter-combinations-of-a-phone-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each digit 2-9 on an old phone keypad stands for three or four letters. Given a string of such digits, produce every word you could spell by choosing one letter for each digit. An empty input gives an empty list.

## Idea

The answer is the Cartesian product of the letter groups, one group per digit. Backtracking builds it position by position: at position `i`, try every letter of `digits[i]`, go one level deeper, and remove the letter again before trying the next one. When the path is as long as the input, it is a finished word.

## Steps

1. If `digits` is empty, return an empty list.
2. Keep a map from digit to letters and a `path` buffer for the current word.
3. `backtrack(i)`:
   - If `i == len(digits)`, add the path as a string to the result.
   - Otherwise, for each letter of `digits[i]`: append it, call `backtrack(i + 1)`, then pop it.
4. Call `backtrack(0)` and return the result.

## Complexity

- **Time:** O(4ⁿ · n): up to 4ⁿ words, each of length n to copy out.
- **Space:** O(n) for the recursion and path, besides the output.
