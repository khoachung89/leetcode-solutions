# 2602. Minimum Operations to Make All Array Elements Equal

**Difficulty:** Medium · **Tags:** Array, Binary Search, Sorting, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-all-array-elements-equal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For each query value `q`, report the number of unit increments and decrements needed to turn every array element into `q`, which is the sum of `|x - q|` over the array. Queries are independent.

## Idea

After sorting, the elements below `q` form a prefix and the rest a suffix. For the prefix of length `i` the cost is `q * i - (sum of the prefix)`; for the suffix it is `(sum of the suffix) - q * (n - i)`. With prefix sums and a binary search for `i`, each query costs O(log n).

## Steps

1. Sort `nums` and build prefix sums `prefix[0..n]`.
2. For each query `q`, find `i` = number of elements smaller than `q` (lower bound).
3. Answer `q * i - prefix[i] + (prefix[n] - prefix[i]) - q * (n - i)`.

Use 64-bit integers: the answer can reach about `10^5 * 10^9`.

## Complexity

- **Time:** O((n + m) log n) for `m` queries.
- **Space:** O(n) for the sorted copy and prefix sums.
