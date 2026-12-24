# 2167. Minimum Time to Remove All Cars Containing Illegal Goods

**Difficulty:** Hard · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/minimum-time-to-remove-all-cars-containing-illegal-goods/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A train is a binary string; every `'1'` car must go. Removing an end car costs 1 and removing a car from the middle costs 2. Find the least total time.

## Idea

Any optimal plan splits the train into three parts: a prefix removed from the left (cost = its length), a middle part where each `'1'` is removed individually (cost 2 each), and a suffix removed from the right (cost = its length). Fix the point `i` where the right suffix starts after it. Then the left two parts only concern `s[0..i]`, and their best cost obeys a tiny recurrence:

`left(i) = min(left(i-1) + (2 if s[i] == '1' else 0), i + 1)`

The first option keeps the earlier plan and deals with car `i` in the middle; the second removes the whole prefix from the left. The answer is the minimum of `left(i) + (n - 1 - i)` over every `i`, plus the option of removing all `n` cars from the right.

## Steps

1. Set `best = n` and `left = 0`.
2. For each index `i`, update `left` with the recurrence above.
3. Update `best = min(best, left + n - 1 - i)`.
4. Return `best`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
