# 961. N-Repeated Element in Size 2N Array

**Difficulty:** Easy · **Tags:** Array, Hash Table, Pigeonhole Principle · [Problem on LeetCode](https://leetcode.com/problems/n-repeated-element-in-size-2n-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array of length `2n` holds `n + 1` distinct values, and one of them fills half the array. Return that value.

## Idea

With `2n` slots and `n + 1` distinct values, if one value takes `n` slots the other `n` values take one slot each. So the repeated value is the **only** value that occurs more than once, and the first value we meet a second time must be it.

## Steps

1. Keep a set of values seen so far.
2. Walk the array; if the current value is already in the set, return it.
3. Otherwise add it and continue.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(n) for the set. (An O(1)-space variant checks distances 1, 2 and 3: two copies of the answer always lie within 3 positions of each other.)
