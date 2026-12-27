# 2190. Most Frequent Number Following Key In an Array

**Difficulty:** Easy · **Tags:** Array, Hash Table, Counting · [Problem on LeetCode](https://leetcode.com/problems/most-frequent-number-following-key-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Look at every place where the value `key` is immediately followed by another element, and report which value shows up most often in that "right after `key`" spot. The winner is guaranteed to be unique.

## Idea

Only adjacent pairs `(nums[i], nums[i + 1])` with `nums[i] == key` matter. Count the second element of each such pair in a hash map and keep the value with the largest count seen so far, so no second pass over the map is needed.

## Steps

1. Walk `i` from `0` to `n - 2`.
2. When `nums[i] == key`, increment the count of `nums[i + 1]`.
3. If that count beats the best so far, remember this value as the answer.
4. Return the remembered value.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(n) in the worst case for the counts (O(1000) given the value range).
