# 3301. Maximize the Total Height of Unique Towers

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximize-the-total-height-of-unique-towers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Give each tower a positive whole height no greater than its own limit, with all heights different. Return the largest possible total, or `-1` if distinct heights cannot be assigned.

## Idea

Handle the towers from the largest limit to the smallest. The tallest-limit tower should simply take its limit. Every next tower takes its own limit unless that would collide with the height just given, in which case it takes one less than that height: `cur = min(h, previous - 1)`. Giving each tower the highest free value never hurts the towers after it, because they all have limits no larger and only need values below. If some `cur` drops to 0, no valid assignment exists.

## Steps

1. Sort the limits in descending order.
2. Keep `cap`, starting at infinity. For each limit `h`: `cur = min(h, cap)`; if `cur <= 0` return `-1`; add `cur`; set `cap = cur - 1`.
3. Return the total (64-bit).

## Complexity

- **Time:** O(n log n).
- **Space:** O(n) for the sorted copy.
