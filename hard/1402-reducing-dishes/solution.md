# 1402. Reducing Dishes

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/reducing-dishes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each dish has a satisfaction value (possibly negative). A chef cooks some of the dishes, in any order, one per time unit; a dish cooked at time `t` (starting from 1) is worth `t` times its satisfaction. Choose which dishes to cook and in what order to maximise the total, which may also be 0 by cooking nothing.

## Idea

For a fixed set of dishes, the best order puts the larger values later (sorted ascending), so they get the larger multipliers.

Now build the set from the best dish downwards. Suppose some dishes are already chosen, with value sum `S`. Putting one more dish `x` at the **front** of the schedule pushes every chosen dish one slot later, adding `S` to the total, and `x` itself is cooked at time 1, adding `x`. So the gain is `S + x`, the new running sum. Since we add dishes in decreasing order, this running sum only grows while it stays positive and, once it drops to 0 or below, every later (smaller) dish would make it smaller still. Stop at that point.

So the answer is the sum of the positive prefix sums of the values sorted in descending order.

## Steps

1. Sort the values in descending order.
2. Walk through them keeping `suffix` (sum of the values taken so far) and `total`.
3. Add each value to `suffix`; if `suffix <= 0`, stop; otherwise add `suffix` to `total`.
4. Return `total`.

## Complexity

- **Time:** O(n log n) for the sort; the walk is O(n).
- **Space:** O(1) beyond the sort (O(n) where a sorted copy is made).
