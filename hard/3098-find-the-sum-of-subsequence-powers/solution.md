# 3098. Find the Sum of Subsequence Powers

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Sorting · [Problem on LeetCode](https://leetcode.com/problems/find-the-sum-of-subsequence-powers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The power of a subsequence is the smallest absolute difference between two of its elements. Sum the power over all subsequences of length `k`, modulo 10^9 + 7.

## Idea

Choosing a subsequence means choosing a subset, so sort the array first. In a sorted subset the smallest difference is always between two neighbours, so the power is the minimum neighbouring gap.

The power of any subset is one of the pairwise differences `a[j] - a[i]`, of which there are at most `n(n-1)/2`. Let `F(d)` be the number of `k`-subsets whose neighbouring gaps are all at least `d`. Then the number of subsets whose power is exactly `d` is `F(d) - F(d')`, where `d'` is the next larger pairwise difference, and the answer is the sum of `d · (F(d) - F(d'))` over the distinct differences.

`F(d)` is a counting DP over chains: `ways[i][j]` = number of `j`-element valid chains ending at index `i` = sum of `ways[q][j-1]` over `q` with `a[i] - a[q] >= d`. Those `q` form a prefix `0..ptr-1` that only grows as `i` grows, so with prefix sums each `F(d)` costs O(n·k).

## Steps

1. Sort the array and collect the distinct pairwise differences.
2. For each difference `d`, from largest to smallest, compute `F(d)` with the prefix-sum DP and a moving pointer.
3. Add `d · (F(d) - F(previous larger d))` to the answer, all modulo 10^9 + 7.

## Complexity

- **Time:** O(n² · n·k), at most about 1225 differences times 50·50 states.
- **Space:** O(n·k) for one DP table.
