# 3209. Number of Subarrays With AND Value of K

**Difficulty:** Hard · **Tags:** Array, Binary Search, Bit Manipulation, Segment Tree · [Problem on LeetCode](https://leetcode.com/problems/number-of-subarrays-with-and-value-of-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Count the non-empty contiguous subarrays whose bitwise AND of all elements equals `k`.

## Idea
Fix the right end `i`. As the left end moves further left, the AND can only lose bits, and each change loses at least one of about 31 bits. So the subarrays ending at `i` have at most ~31 distinct AND values, and equal values form contiguous blocks of left ends. Keep that short list as `(value, count)` pairs. Moving to `i + 1`, AND every value with `nums[i + 1]`, merge equal neighbours (the values stay ordered by left end, so equal results are adjacent), and add the new one-element subarray. Then add the count of the pair whose value is `k`.

## Steps
1. `groups` empty, `total = 0`.
2. For each `x`: build the new list from `(v & x, c)` for every old pair, merging when the value equals the last one added; then add `(x, 1)` the same way.
3. Add to `total` the count paired with `k`, if any.
4. Return `total` (64-bit, it can reach about `n^2 / 2`).

## Complexity
- **Time:** O(n log M), where M is the largest value (about 31 pairs per index).
- **Space:** O(log M).
