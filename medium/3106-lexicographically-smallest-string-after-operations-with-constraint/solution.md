# 3106. Lexicographically Smallest String After Operations With Constraint

**Difficulty:** Medium · **Tags:** String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/lexicographically-smallest-string-after-operations-with-constraint/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The distance between two letters is measured around the alphabet circle ('a' and 'z' are neighbours), and the distance between two equal-length strings is the sum over positions. Given a string and a budget `k`, build the lexicographically smallest string whose distance from the original is at most `k`.

## Idea

The first position matters more than everything after it, so spend the budget greedily from the left. Each letter wants to become `'a'`; the cost is `min(c, 26 - c)` (go down, or go up through `'z'`). If the budget covers it, make it `'a'`. Otherwise spend the whole rest of the budget moving that letter down, which is the best we can do for it, and leave the remaining letters unchanged.

## Steps

1. For each character with alphabet index `c`, compute `toA = min(c, 26 - c)`.
2. If `k >= toA`, write `'a'` and subtract `toA` from `k`.
3. Otherwise write the letter `c - k` and set `k = 0`; later letters stay as they are.

Moving up through `'z'` can only help when it reaches `'a'`; if the budget falls short, going down is always better, because any letter reached by going up is larger than the original.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the output string.
