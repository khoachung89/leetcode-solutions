# 2079. Watering Plants

**Difficulty:** Medium · **Tags:** Array, Simulation · [Problem on LeetCode](https://leetcode.com/problems/watering-plants/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Plants stand at positions `0..n-1` and a river is at position `-1`. You start at the river with a full can and water the plants in order. Before a plant, if the can holds less than that plant needs, you must walk back to the river to refill and return. Count the total steps walked.

## Idea

Moving from plant `i - 1` to plant `i` costs one step. A refill before plant `i` means walking from position `i - 1` to `-1` and back, which is `i + i = 2i` extra steps. The order is fixed and refilling only when forced is exactly the rule, so a direct simulation with this formula is enough.

## Steps

1. `steps = 0`, `water = capacity`.
2. For each plant `i`: if `water < plants[i]`, add `2 * i` and refill.
3. Add `1` for the step onto plant `i` and subtract its need from `water`.
4. Return `steps`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
