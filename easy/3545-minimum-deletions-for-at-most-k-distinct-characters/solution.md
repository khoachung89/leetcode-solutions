# 3545. Minimum Deletions for At Most K Distinct Characters

**Difficulty:** Easy · **Tags:** Hash Table, String, Greedy, Sorting, Counting · [Problem on LeetCode](https://leetcode.com/problems/minimum-deletions-for-at-most-k-distinct-characters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Delete as few characters as possible from a lowercase string so that at most `k` different letters remain. Return the number of deletions.

## Idea

Deleting only some copies of a letter never reduces the number of distinct letters, so each letter is either kept whole or removed whole. If there are `D` distinct letters and `D > k`, exactly `D - k` letters must go, and the cheapest choice is the `D - k` rarest ones.

## Steps

1. Count each letter.
2. Sort the counts in increasing order.
3. Return the sum of the first `D - k` counts (0 when `D <= k`).

## Complexity

- **Time:** O(n + 26 log 26).
- **Space:** O(26).
