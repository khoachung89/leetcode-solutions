# 2073. Time Needed to Buy Tickets

**Difficulty:** Easy · **Tags:** Array, Queue, Simulation · [Problem on LeetCode](https://leetcode.com/problems/time-needed-to-buy-tickets/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

People queue for tickets; each buys one ticket per second and rejoins the back if they still need more, and those who are done leave. Find when the person at position `k` has bought all of theirs.

## Idea

No queue simulation is needed. Person `k` needs `t = tickets[k]` rounds. In those rounds, everyone at or before `k` buys up to `t` tickets, but everyone behind `k` only gets `t - 1` turns, because `k` finishes in round `t` before they are served. Each purchase costs one second, so the answer is the sum of these capped counts.

## Steps

1. Let `need = tickets[k]`.
2. For each `i`, add `min(tickets[i], need)` if `i <= k`, otherwise `min(tickets[i], need - 1)`.
3. Return the sum.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
