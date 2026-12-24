# 3193. Count the Number of Inversions

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/count-the-number-of-inversions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the permutations of `0..n-1` that satisfy a list of requirements, each saying that the prefix ending at a given index contains exactly a given number of inversions. One requirement always covers the whole array. Return the count modulo `10^9 + 7`.

## Idea

Build the permutation one position at a time, but think only about **relative order**: when the element at position `i` is appended, what matters is how many of the `i` earlier elements are larger than it, a number `k` anywhere in `0..i`, and every `k` is possible regardless of the earlier arrangement. Appending it adds exactly `k` inversions. So with `dp[j]` = number of ways the prefix of length `i` has `j` inversions,

`new[j] = dp[j] + dp[j-1] + ... + dp[j-i]`,

a window sum that prefix sums answer in O(1). A requirement at index `i` simply zeroes every `dp[j]` except `j = cnt`. Inversion counts above the largest requirement can never be fixed again (they only grow), so the table only needs `max cnt + 1` columns.

## Steps

1. Store the requirement for each end index; let `m` be the largest count. If the requirement at index 0 is positive, return 0.
2. Start with `dp = [1, 0, ..., 0]` (one element, no inversions).
3. For `i = 1 .. n-1`: rebuild `dp` with the window sum of width `i + 1` using prefix sums; if index `i` has a requirement, keep only that entry.
4. Return `dp[required count at n-1]`.

## Complexity

- **Time:** O(n · m), with `m` the largest required count.
- **Space:** O(m).
