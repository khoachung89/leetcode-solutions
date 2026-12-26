# 3718. Smallest Missing Multiple of K

**Difficulty:** Easy · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/smallest-missing-multiple-of-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the smallest positive multiple of `k` (that is `k`, `2k`, `3k`, ...) that does not appear in the array.

## Idea

Put the numbers in a hash set and test `k`, `2k`, `3k`, ... in order. The array has `n` elements, so at most `n` multiples can be present and the loop stops after at most `n + 1` tests.

## Steps

1. Build a set of the values.
2. Start with `m = k` and add `k` while `m` is in the set.
3. Return `m`.

## Complexity

- **Time:** O(n)
- **Space:** O(n)
