# 1701. Average Waiting Time

**Difficulty:** Medium · **Tags:** Array, Simulation · [Problem on LeetCode](https://leetcode.com/problems/average-waiting-time/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One chef cooks orders one at a time in arrival order. Each customer has an arrival time and a cooking time; their wait runs from arrival until their dish is done. Return the mean wait over all customers.

## Idea

Keep a single clock: the time at which the chef is next free. An order starts at the later of that clock and the customer's arrival (the chef may be idle, or the customer may have to queue), finishes `prep` later, and the customer's wait is the finish time minus the arrival.

## Steps

1. `clock = 0`, `total = 0`.
2. For each `(arrival, prep)` in order: `clock = max(clock, arrival) + prep`; add `clock - arrival` to `total`.
3. Return `total / n`.

The total can pass 2^31 (10^5 customers, each waiting up to about 10^9), so C# keeps it in a `long`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
