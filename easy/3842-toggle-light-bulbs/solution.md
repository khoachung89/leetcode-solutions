# 3842. Toggle Light Bulbs

**Difficulty:** Easy · **Tags:** Array, Hash Table, Sorting, Simulation · [Problem on LeetCode](https://leetcode.com/problems/toggle-light-bulbs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Light bulbs numbered 1 to 100 start off. Each number in the input flips that bulb. List the bulbs that end up on, in increasing order.

## Idea
A bulb is on exactly when it was flipped an odd number of times. Keep a boolean per bulb, flip it, then scan 1..100 in order, so no sorting is needed.

## Steps
1. `on = [False] * 101`.
2. Flip `on[b]` for every `b`.
3. Return every `i` in 1..100 with `on[i]`.

## Complexity
- **Time:** O(n + 100).
- **Space:** O(100).
