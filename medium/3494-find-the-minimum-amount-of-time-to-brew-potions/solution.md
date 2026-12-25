# 3494. Find the Minimum Amount of Time to Brew Potions

**Difficulty:** Medium · **Tags:** Array, Simulation, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/find-the-minimum-amount-of-time-to-brew-potions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Potions are brewed in a fixed order, each passing through all wizards in a fixed order. Wizard `i` spends `skill[i] * mana[j]` on potion `j`, a wizard handles one potion at a time, and a potion must be handed to the next wizard the instant the previous one finishes (no waiting in between). Find when the last potion is done.

## Idea

Because a potion never waits between wizards, its whole timeline is fixed by one number, its start time `t`: wizard `i` works on it from `t + P[i] * m` to `t + P[i+1] * m`, where `P` is the prefix sum of `skill` and `m = mana[j]`.

The only constraint is that wizard `i` must have finished the previous potion: `t + P[i] * m >= finish[i]`. Starting as early as possible is always best (it only frees the wizards sooner for later potions), so

`t = max over i of (finish[i] - P[i] * m)`

and then every `finish[i]` becomes `t + P[i+1] * m`. After the last potion, `finish[n-1]` is the answer.

## Steps

1. Build prefix sums `P` of `skill`.
2. For each potion: compute the earliest start `t` with the formula above, then update every wizard's finish time.
3. Return the last wizard's finish time.

## Complexity

- **Time:** O(n · m).
- **Space:** O(n).
