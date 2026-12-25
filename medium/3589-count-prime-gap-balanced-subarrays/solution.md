# 3589. Count Prime-Gap Balanced Subarrays

**Difficulty:** Medium · **Tags:** Array, Math, Queue, Sliding Window, Number Theory, Monotonic Queue · [Problem on LeetCode](https://leetcode.com/problems/count-prime-gap-balanced-subarrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the subarrays that contain at least two primes and in which the largest prime minus the smallest prime is at most `k`.

## Idea

Fix the right end `r`. Moving the left end further left only adds primes, so the gap condition holds for all starts from some `left` up to `r`, and `left` never moves back as `r` grows: a sliding window. Two monotonic deques of prime indexes give the window's largest and smallest prime in O(1).

The "at least two primes" condition is a different cut: the start must be at or before `second`, the index of the second-latest prime seen. So the number of good subarrays ending at `r` is `second - left + 1` when `second >= left`, and 0 otherwise.

A sieve marks the primes up to `max(nums)` first.

## Steps

1. Sieve of Eratosthenes up to `max(nums)`.
2. For each `r`: if `nums[r]` is prime, update `last`/`second`, push `r` into both deques, and advance `left` while max prime minus min prime exceeds `k` (dropping deque fronts that fall out).
3. Add `max(0, second - left + 1)` to the answer.

## Complexity

- **Time:** O(n + M log log M) with `M = max(nums)`.
- **Space:** O(n + M).
