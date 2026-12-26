# 1248. Count Number of Nice Subarrays

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math, Sliding Window, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/count-number-of-nice-subarrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the contiguous subarrays that contain exactly `k` odd numbers.

## Idea

Replace each number by 1 if it is odd and 0 if it is even. Then the question becomes: how many subarrays sum to exactly `k`? With prefix sums `P`, the subarray ending at `i` and starting after prefix `j` has `P[i] - P[j]` odd numbers, so for each end we need the number of earlier prefixes equal to `P[i] - k`. Prefix values never exceed `n`, so a plain array of counts serves as the hash map.

## Steps

1. `seen[0] = 1` (the empty prefix), `odd = 0`, `total = 0`.
2. For each number, add 1 to `odd` if it is odd.
3. If `odd >= k`, add `seen[odd - k]` to `total`.
4. Increase `seen[odd]`.
5. Return `total`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(n) for the counts of prefix values.
