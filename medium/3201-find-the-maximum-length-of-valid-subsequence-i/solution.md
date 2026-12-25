# 3201. Find the Maximum Length of Valid Subsequence I

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/find-the-maximum-length-of-valid-subsequence-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Pick a subsequence in which every pair of neighbours has a sum of the same parity (all sums even, or all sums odd), and report the greatest length such a subsequence can have.

## Idea
Only parities matter. If every neighbour sum is even, neighbours share a parity, so the whole subsequence is all even or all odd: take every value of that parity. If every neighbour sum is odd, parities alternate. The longest alternating-parity subsequence is found greedily: walk the array and take a value whenever its parity differs from the last one taken (taking the first value is never worse, since any alternating subsequence can be shifted to start at the earliest value of its starting parity). The answer is the best of the three counts.

## Steps
1. Count even values and odd values.
2. Walk once, keeping `last` parity taken; whenever the current parity differs, add one to `alt` and update `last`.
3. Return `max(even, odd, alt)`.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
