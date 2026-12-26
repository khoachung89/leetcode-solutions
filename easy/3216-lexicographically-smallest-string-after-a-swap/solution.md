# 3216. Lexicographically Smallest String After a Swap

**Difficulty:** Easy · **Tags:** String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/lexicographically-smallest-string-after-a-swap/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A string of digits may have at most one swap of two neighbouring digits that are both even or both odd. Return the smallest string (in dictionary order) you can get.

## Idea
A swap of positions `i, i + 1` helps only if it puts a smaller digit first, that is `s[i] > s[i + 1]`, and it is allowed only when they share parity. In dictionary order the earliest changed position decides, so the best move is the first such pair from the left; any later swap leaves a larger prefix, and if none exists, the string stays as it is.

## Steps
1. Scan `i` from 0 to `n - 2`.
2. At the first `i` with `s[i] > s[i + 1]` and equal parity, swap them and stop.
3. Return the string.

## Complexity
- **Time:** O(n).
- **Space:** O(n) for the character array.
