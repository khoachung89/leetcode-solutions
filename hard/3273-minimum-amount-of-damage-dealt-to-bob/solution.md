# 3273. Minimum Amount of Damage Dealt to Bob

**Difficulty:** Hard · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-amount-of-damage-dealt-to-bob/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every second, each living enemy hits Bob for its own damage value, then Bob strikes one living enemy for `power` health. Choose the order of strikes to minimize the total damage Bob takes before all enemies are dead.

## Idea

Once Bob starts on an enemy there is no reason to switch: enemy `i` needs exactly `t_i = ceil(health_i / power)` strikes, and finishing it sooner never hurts. So the question is only the **order** of enemies. If enemy `i` dies at time `T_i` (the sum of `t` over it and everyone before it), it deals `damage_i * T_i`.

Exchange argument: for two neighbours `a` then `b`, swapping them changes the total by `damage_b * t_a - damage_a * t_b`. So `a` should come first when `damage_a * t_b > damage_b * t_a`, i.e. sort by `damage / t` decreasing (compare by cross-multiplying to stay in integers). This is the classic weighted shortest-processing-time rule.

## Steps

1. Compute `t_i = ceil(health_i / power)`.
2. Sort indexes so that `a` precedes `b` when `damage_a * t_b > damage_b * t_a`.
3. Walk the order, adding `t_i` to the elapsed time and `damage_i * elapsed` to the answer (64-bit).

## Complexity

- **Time:** O(n log n).
- **Space:** O(n).
