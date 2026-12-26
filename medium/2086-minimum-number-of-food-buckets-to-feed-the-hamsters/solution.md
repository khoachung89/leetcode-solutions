# 2086. Minimum Number of Food Buckets to Feed the Hamsters

**Difficulty:** Medium · **Tags:** String, Dynamic Programming, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-food-buckets-to-feed-the-hamsters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string marks hamsters (`'H'`) and empty cells (`'.'`). A bucket placed in an empty cell feeds the hamsters directly left and right of it. Find the fewest buckets that feed every hamster, or `-1` if some hamster cannot be fed.

## Idea

Scan left to right. A hamster already fed by a bucket on its left needs nothing. Otherwise it needs a bucket on one of its two sides, and the right side is never worse: a bucket on the left can only help hamsters further left, which are all fed already, while a bucket on the right might also feed the hamster two cells ahead (as in `H.H`). Only if the right cell is blocked do we fall back to the left; if both are blocked, the answer is `-1`.

## Steps

1. Copy the string into a mutable array and set `buckets = 0`.
2. For each hamster at `i`: skip it if `s[i - 1]` is a bucket.
3. Else if `s[i + 1]` is empty, put a bucket there.
4. Else if `s[i - 1]` is empty, put a bucket there.
5. Else return `-1`. After the scan return `buckets`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(n) for the mutable copy (O(1) extra if marks are kept in variables).
