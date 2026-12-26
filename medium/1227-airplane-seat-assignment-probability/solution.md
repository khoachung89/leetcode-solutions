# 1227. Airplane Seat Assignment Probability

**Difficulty:** Medium · **Tags:** Math, Dynamic Programming, Brainteaser, Probability and Statistics · [Problem on LeetCode](https://leetcode.com/problems/airplane-seat-assignment-probability/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

`n` passengers board a plane with `n` seats, one ticket each. The first passenger has lost their ticket and sits in a uniformly random seat. Each later passenger takes their own seat if it is free, otherwise a uniformly random free seat. Find the probability that the last passenger ends up in their own seat.

## Idea

Look at the moment someone (the first passenger, or a displaced one) picks a random seat. Three things can happen:

- they pick **seat 1** (the first passenger's seat): from then on everybody finds their own seat free, so the last passenger gets seat `n`;
- they pick **seat `n`**: the last passenger is doomed;
- they pick any **other** seat: that seat's owner will be displaced later and face the same kind of choice.

Seats 1 and `n` are always both still free at every such moment until one of them is taken, and each random pick treats them the same way. So the process ends with seat 1 or seat `n` taken first with equal probability: the answer is 1/2 for every `n >= 2`. For `n = 1` the single passenger's random seat is their own, so the answer is 1.

The same result comes out of the DP `f(n) = 1/n + (1/n) · (f(2) + f(3) + ... + f(n - 1))` (the first passenger either picks seat 1, or seat `k` with 2 ≤ k ≤ n - 1, which leaves a smaller copy of the same problem), which evaluates to 1/2 for all `n >= 2`.

## Steps

1. If `n == 1`, return 1.0.
2. Otherwise return 0.5.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
