# 873. Length of Longest Fibonacci Subsequence

**Difficulty:** Medium · **Tags:** Array, Hash Table, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/length-of-longest-fibonacci-subsequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a strictly increasing array of positive integers, find the longest subsequence in which every element from the third on is the sum of the two before it. Return its length, or 0 if no such subsequence has at least three elements.

## Idea

A Fibonacci-like sequence is fully determined by its last two elements: the one before them must be their difference. So define the state by the last pair `(j, k)`. If `arr[k] - arr[j]` exists in the array at an index `i < j`, the sequence ending in `(i, j)` extends by one. A hash map from value to index finds `i` in O(1). Because the array is strictly increasing, `i < j` is the same as `arr[k] - arr[j] < arr[j]`.

## Steps

1. Map every value to its index.
2. `dp[j][k]` starts at 2 (any pair is a sequence of length 2).
3. For every `k` and every `j < k`: let `prev = arr[k] - arr[j]`. If `prev < arr[j]` and `prev` is in the map at index `i`, set `dp[j][k] = dp[i][j] + 1` and update the best answer.
4. Return the best (0 if it never reached 3).

## Complexity

- **Time:** O(n^2) pairs, each handled in O(1).
- **Space:** O(n^2) for the table.
