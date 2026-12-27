# 1758. Minimum Changes To Make Alternating Binary String

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/minimum-changes-to-make-alternating-binary-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Given a string of `0`s and `1`s, find the fewest character flips that leave no two neighbouring characters equal.

## Idea
Only two alternating strings of a given length exist: `0101...` and `1010...`. Every position that disagrees with the first pattern agrees with the second, so if `d` positions mismatch `0101...`, exactly `n - d` mismatch `1010...`. The answer is `min(d, n - d)`.

## Steps
1. Count positions `i` where `s[i]` differs from `i % 2`.
2. Return `min(count, n - count)`.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
