# 3442. Maximum Difference Between Even and Odd Frequency I

**Difficulty:** Easy · **Tags:** Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/maximum-difference-between-even-and-odd-frequency-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among the letters of a string, pick one whose count is odd and one whose count is even (and non-zero), and maximise the first count minus the second.

## Idea

The two choices are independent: take the largest odd count and subtract the smallest even count.

## Steps

1. Count the letters.
2. `maxOdd` = largest odd count, `minEven` = smallest positive even count.
3. Return `maxOdd - minEven`.

## Complexity

- **Time:** O(n).
- **Space:** O(1) (26 counters).
