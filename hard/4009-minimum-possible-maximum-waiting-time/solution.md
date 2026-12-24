# 4009. Minimum Possible Maximum Waiting Time

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Memoization · [Problem on LeetCode](https://leetcode.com/problems/minimum-possible-maximum-waiting-time/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cars arrive in a fixed order at two fuel dispensers, each holding a limited amount of fuel. A car may only pick a dispenser that still has enough fuel for it; it waits until that dispenser is free, then refuels for as many seconds as its demand. The next car is let in as soon as the previous one starts. If no dispenser has enough fuel for the current car, everything stops. Among the choices that serve the most cars, minimise the longest wait; return -1 if not even the first car can be served.

## Idea

Look at the moment car `i` is let in. What matters for the future is:

- the fuel left in each dispenser (`<= 50` each);
- how long until each dispenser is free, measured from this moment.

Those waiting offsets are small: a dispenser is busy for at most one demand (`<= 20`) after the car that took it started, and time only moves forward. So the state `(f0, f1, a0, a1)` takes few values; within one layer `f0 + f1` is even fixed, because the fuel used so far is the sum of the served demands.

Sending car `i` (demand `d`) to dispenser 0 costs a wait of `a0`; the clock then jumps to that start, so the new offsets are `d` for dispenser 0 and `max(0, a1 - a0)` for dispenser 1 (symmetrically for dispenser 1). We keep, for every state, the smallest "max wait so far".

"Serve as many cars as possible" falls out of the layering: the process may only stop when no dispenser fits the car, so the number of served cars on a path is the last layer it reaches. The deepest non-empty layer is the maximum, and the best value among its states is the answer.

## Steps

1. Start with one state `(fuel[0], fuel[1], 0, 0)` with value 0.
2. For each car, build the next layer from both possible dispensers, keeping the minimum value per state.
3. If the next layer is empty, stop; otherwise count the car as served.
4. Return -1 if no car was served, else the minimum value in the last layer.

## Complexity

- **Time:** O(n · S) where `S` is the number of reachable states per layer. Within one layer `f0 + f1` is fixed (the fuel used so far), so `S <= 51 · 21 · 21`, about 22,000.
- **Space:** O(S) for two layers.
