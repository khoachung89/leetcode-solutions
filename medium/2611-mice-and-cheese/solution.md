# 2611. Mice and Cheese

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/mice-and-cheese/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each piece of cheese is eaten by one of two mice, and piece `i` is worth `reward1[i]` to the first mouse and `reward2[i]` to the second. The first mouse must eat exactly `k` pieces. Maximise the total reward.

## Idea

Start from the plan where the second mouse eats everything, worth `sum(reward2)`. Handing piece `i` to the first mouse changes the total by `reward1[i] - reward2[i]`, independently of the other pieces. So we must pick exactly `k` of these differences, and the best choice is the `k` largest.

## Steps

1. `total = sum(reward2)`; compute `gain[i] = reward1[i] - reward2[i]`.
2. Sort the gains in descending order (or use a quickselect / heap).
3. Add the first `k` gains to `total` and return it.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the gains.
