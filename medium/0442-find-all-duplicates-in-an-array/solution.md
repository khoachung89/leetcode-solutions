# 442. Find All Duplicates in an Array

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sorting · [Problem on LeetCode](https://leetcode.com/problems/find-all-duplicates-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array of length `n` holds values in `1..n`, each appearing once or twice. Return the values that appear twice, in linear time and with constant extra space (the output does not count).

## Idea

The values fit the indices: value `v` owns slot `v - 1`. Use the sign of that slot as a "seen" bit. The first time we meet `v`, flip `nums[v-1]` negative; the second time, the slot is already negative, so `v` is a duplicate. The array itself becomes the hash set, and reading `abs(x)` recovers each value even after its own slot was flipped.

## Steps

1. For each `x` in the array, let `v = |x|`.
2. If `nums[v - 1] < 0`, add `v` to the answer.
3. Otherwise negate `nums[v - 1]`.
4. Return the answer (any order is accepted).

## Complexity

- **Time:** O(n).
- **Space:** O(1) extra (the input is reused as the marker array).
