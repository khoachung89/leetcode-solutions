# 3207. Maximum Points After Enemy Battles

**Difficulty:** Medium · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/maximum-points-after-enemy-battles/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
You start with some energy and zero points. You may repeatedly either fight an enemy you can afford (spend its energy, gain a point, the enemy stays) or, once you own at least one point, absorb an unmarked enemy (gain its energy, the enemy is marked and gone). Return the most points you can collect.

## Idea
Fighting never removes an enemy, so every point is best bought from the cheapest enemy `low`. Absorbing only adds energy, so once you have one point you should absorb every enemy except `low` itself (you keep it to fight). The first point needs `currentEnergy >= low`; if that fails, nothing can ever happen. Otherwise all energy you will ever hold is `currentEnergy + sum - low`, and each point costs `low`, so the answer is that total divided by `low`. The order is always feasible: fight `low` once, absorb everything else, then keep fighting.

## Steps
1. Find `low = min(enemyEnergies)` and the total sum (64-bit).
2. If `currentEnergy < low`, return 0.
3. Return `(currentEnergy + sum - low) / low`.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
