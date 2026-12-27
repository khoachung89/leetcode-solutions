# 2710. Remove Trailing Zeros From a String

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/remove-trailing-zeros-from-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A positive integer is given as a decimal string. Return it with all zeros at its end removed.

## Idea
Only the tail matters. Walk a cut position backwards from the end while it sits on a `'0'`, then keep the prefix before it. The number is positive, so its first digit is not zero and the scan always stops before emptying the string.

## Steps
1. Set `end = len(num)`.
2. While `num[end - 1]` is `'0'`, decrease `end`.
3. Return `num[:end]`.

## Complexity
- **Time:** O(n).
- **Space:** O(1) besides the returned string.
