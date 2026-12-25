# 2606. Find the Substring With Maximum Cost

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/find-the-substring-with-maximum-cost/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every lowercase letter has a value: its alphabet position by default, or an override given by `chars` and `vals`. The cost of a substring is the sum of its letters' values (the empty substring costs 0). Return the largest cost of any substring.

## Idea

Replace each character by its value and this is the maximum subarray sum problem, with the empty subarray allowed. Kadane's algorithm keeps the best sum of a substring ending at the current position, restarting at 0 whenever the running sum goes negative.

## Steps

1. Build a 26-entry value table: `i + 1` for letter `i`, then apply the overrides.
2. `cur = best = 0`. For each character `c`: `cur = max(0, cur + value[c])`, `best = max(best, cur)`.
3. Return `best`.

## Complexity

- **Time:** O(n + |chars|).
- **Space:** O(1) (a 26-entry table).
