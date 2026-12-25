# 696. Count Binary Substrings

**Difficulty:** Easy · **Tags:** Two Pointers, String · [Problem on LeetCode](https://leetcode.com/problems/count-binary-substrings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the substrings of a 0/1 string that have equally many 0s and 1s with all 0s together and all 1s together (like `0011` or `10`). Equal substrings at different positions count separately.

## Idea

Such a substring always sits across the boundary of two neighbouring runs, like `000|11`: it takes some characters from the end of the first run and the same number from the start of the second. With run lengths `p` and `q` there are exactly `min(p, q)` of them. So split the string into runs and add `min` of every neighbouring pair, keeping only the previous and current run length.

## Steps

1. `prev = 0`, `cur = 1`, `total = 0`.
2. For each next character: if it equals the previous one, `cur += 1`; otherwise `total += min(prev, cur)`, `prev = cur`, `cur = 1`.
3. Return `total + min(prev, cur)`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
