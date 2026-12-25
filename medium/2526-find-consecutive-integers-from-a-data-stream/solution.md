# 2526. Find Consecutive Integers from a Data Stream

**Difficulty:** Medium · **Tags:** Hash Table, Design, Queue, Counting, Data Stream · [Problem on LeetCode](https://leetcode.com/problems/find-consecutive-integers-from-a-data-stream/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Numbers arrive one at a time. After each one, say whether the latest `k` numbers (if at least `k` have arrived) are all equal to a fixed target `value`.

## Idea

"The last `k` numbers all equal `value`" is the same as "the streak of `value` that ends at the newest number is at least `k` long". So there is no need to keep a window of `k` numbers: one counter is enough. A number equal to `value` extends the streak by one; any other number breaks it and resets it to 0. Fewer than `k` arrivals can never produce a streak of `k`, so that case needs no special handling.

## Steps

1. Constructor: store `value` and `k`, set `run = 0`.
2. `consec(num)`: `run = run + 1` if `num == value`, else `run = 0`.
3. Return `run >= k`.

## Complexity

- **Time:** O(1) per call.
- **Space:** O(1).
