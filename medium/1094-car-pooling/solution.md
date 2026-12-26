# 1094. Car Pooling

**Difficulty:** Medium · **Tags:** Array, Sorting, Heap (Priority Queue), Simulation, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/car-pooling/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A car drives only forward along a road and has a fixed number of seats. Each trip says how many passengers board at one position and get off at a later one. Decide whether all trips fit without ever exceeding the seat count.

## Idea

We only care about the number of people in the car at each position. A trip adds its passengers at `from` and removes them at `to` (they are already out when others board at `to`). Record these changes in a **difference array**; a running sum over it then gives the load at every position. Positions are small (at most 1000), so the array is tiny. For huge coordinates the same idea works by sorting the events.

## Steps

1. `change` of size 1002, all zero.
2. For each trip `[people, from, to]`: `change[from] += people`, `change[to] -= people`.
3. Walk `change` with a running sum; if it ever exceeds the capacity return false.
4. Return true.

## Complexity

- **Time:** O(n + P), with P = 1001 positions.
- **Space:** O(P).
