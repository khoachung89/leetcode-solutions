# 2841. Maximum Sum of Almost Unique Subarray

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/maximum-sum-of-almost-unique-subarray/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among all contiguous blocks of exactly `k` elements that contain at least `m` different values, return the largest sum. If no block qualifies, return 0.

## Idea

Every candidate has the same length `k`, so a fixed-size sliding window visits them all. While it slides we keep the running sum and a map from value to how many times it occurs in the window. The number of keys in that map is the number of distinct values, so each window is checked in O(1).

## Steps

1. Walk the array; add `nums[i]` to the sum and increase its count.
2. Once `i >= k`, remove `nums[i - k]`: subtract it from the sum, decrease its count and delete the key when the count reaches zero.
3. When the window is full (`i >= k - 1`) and the map has at least `m` keys, update the best sum.
4. Return the best sum (0 if never updated).

## Complexity

- **Time:** O(n), each element enters and leaves the window once.
- **Space:** O(k) for the map.

The sum can reach `k * 10^9`, so it needs a 64-bit integer in C#.
