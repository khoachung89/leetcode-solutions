# 2105. Watering Plants II

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Simulation · [Problem on LeetCode](https://leetcode.com/problems/watering-plants-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two gardeners water a row of plants at the same pace, Alice from the left end and Bob from the right, each with a can of fixed capacity that starts full. Before a plant, a gardener whose can holds too little refills it instantly. If they reach the same plant, whoever has more water left takes it (Alice on a tie). Count the refills.

## Idea

The process is fully determined, so simulate it with two pointers walking toward each other. Each side keeps its own remaining water and refills only when it is short for the plant in front of it. The only subtle case is the middle plant when the row has odd length: it is watered once, by the fuller can, and that needs a refill only if even the fuller can is short.

## Steps

1. Set `i = 0`, `j = n - 1`, and both cans full.
2. While `i < j`: for Alice, refill if `a < plants[i]`, then pour; for Bob, the same with `b` and `plants[j]`. Move both pointers inward.
3. If `i == j`, add one refill when `max(a, b) < plants[i]`.
4. Return the refill count.

## Complexity

- **Time:** O(n): each plant is visited once.
- **Space:** O(1).
