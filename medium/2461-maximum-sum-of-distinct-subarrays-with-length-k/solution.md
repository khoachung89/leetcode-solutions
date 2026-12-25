# 2461. Maximum Sum of Distinct Subarrays With Length K

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/maximum-sum-of-distinct-subarrays-with-length-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among all contiguous blocks of exactly `k` elements whose values are all different, return the largest sum. If no block of length `k` has all-distinct values, return 0.

## Idea

Slide a window of size `k` across the array, keeping its sum and a count map of the values inside. The window holds `k` different values exactly when the map has `k` keys (after removing keys whose count drops to 0). Each step adds one element and removes one, so both the sum and the distinctness test are updated in O(1).

## Steps

1. For each index `i`, add `nums[i]` to the sum and to the count map.
2. If `i >= k`, remove `nums[i - k]` from the sum and the map (delete the key at count 0).
3. Once the window is full (`i >= k - 1`) and the map has `k` keys, update the best sum.
4. Return the best sum (0 if no window qualified). Sums can reach about 10^10, so use 64-bit integers.

## Complexity

- **Time:** O(n).
- **Space:** O(k) for the map.
