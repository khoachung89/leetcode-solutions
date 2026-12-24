# 995. Minimum Number of K Consecutive Bit Flips

**Difficulty:** Hard · **Tags:** Array, Bit Manipulation, Queue, Sliding Window, Prefix Sum, Brute-Force Search · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-k-consecutive-bit-flips/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An operation inverts every bit in a window of exactly `k` consecutive positions of a binary array. Find the fewest operations that make every bit 1, or -1 if that is impossible.

## Idea

Two observations make this greedy:

1. Flips commute and flipping the same window twice cancels, so a solution is just a set of window start positions.
2. Look at the leftmost position. Only the window starting there can still change it once windows further left are settled. So scanning left to right, if the current bit reads 0, a window must start here; if it reads 1, starting one would break it. Every choice is forced, so the count is minimal.

Simulating each flip costs O(k). Instead, track how many flips cover the current index (`active`); the bit's real value is the original bit toggled `active` times. A flip started at `i` stops covering at `i + k`, so record that in a difference array `ends` and subtract it when the scan reaches `i + k`.

## Steps

1. Keep `active = 0` and an array `ends` of size `n + 1`.
2. For each index `i`: subtract `ends[i]` from `active`.
3. If `(nums[i] + active)` is even, the bit reads 0: if `i + k > n` the window does not fit, return -1; otherwise start a flip (`active += 1`, `ends[i + k] += 1`, count it).
4. Return the count.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for `ends` (it can be cut to O(k) with a queue of start positions, or O(1) by marking the input).
