# 1903. Largest Odd Number in String

**Difficulty:** Easy · **Tags:** Math, String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/largest-odd-number-in-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a big integer written as a digit string (no leading zeros), return the largest odd number that appears as a contiguous piece of it, as a string, or `""` if there is none.

## Idea

A number is odd exactly when its last digit is odd. Among odd substrings, a longer one is always larger (there are no leading zeros, since the piece can start at index 0), and starting at index 0 gives the longest piece for a given end. So the answer is the prefix that ends at the rightmost odd digit.

## Steps

1. Walk the string from the right.
2. At the first odd digit (index `i`), return `num[0..i]`.
3. If no digit is odd, return `""`.

## Complexity

- **Time:** O(n) for the scan (plus O(n) to build the result).
- **Space:** O(1) besides the returned string.
