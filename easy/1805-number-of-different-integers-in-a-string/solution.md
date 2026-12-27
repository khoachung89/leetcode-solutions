# 1805. Number of Different Integers in a String

**Difficulty:** Easy · **Tags:** Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/number-of-different-integers-in-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Treat every maximal run of digits in a lowercase-and-digit string as an integer and count how many distinct integers appear, where leading zeros do not make a number different.

## Idea

Runs can be far longer than any integer type holds, so never parse them. Instead normalise each run as a string: strip leading zeros but keep at least one digit (`"000"` becomes `"0"`). Equal integers then have equal strings, and a hash set counts the distinct ones.

## Steps

1. Scan the string; skip letters.
2. At a digit, extend `j` to the end of the run.
3. Move the start past leading zeros while more than one digit remains.
4. Add the remaining substring to a set; continue from `j`.
5. Return the set's size.

## Complexity

- **Time:** O(n) scanning plus hashing the substrings, O(n) in total.
- **Space:** O(n) for the set.
