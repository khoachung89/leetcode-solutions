# 1893. Check if All the Integers in a Range Are Covered

**Difficulty:** Easy · **Tags:** Array, Hash Table, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/check-if-all-the-integers-in-a-range-are-covered/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given some closed integer intervals, decide whether every integer from `left` to `right` lies inside at least one of them.

## Idea

Instead of marking every integer of every interval, record only where coverage starts and stops: `+1` at an interval's start and `-1` just after its end. A running sum of these marks (a prefix sum over a difference array) gives, at each integer, how many intervals cover it. Any integer in `[left, right]` where that count is zero is uncovered.

## Steps

1. Make a difference array big enough for values up to 51.
2. For each interval `[a, b]`, add 1 at `a` and subtract 1 at `b + 1`.
3. Walk `x` from 1 to `right`, keeping the running sum `cover`.
4. If `x >= left` and `cover == 0`, return false.
5. Return true after the loop.

## Complexity

- **Time:** O(n + V), where V = 50 is the value range.
- **Space:** O(V) for the difference array.
