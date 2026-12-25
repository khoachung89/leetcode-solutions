# 4008. Minimum Initial Strength to Defeat All Monsters

**Difficulty:** Medium · **Tags:** Array, Binary Search, Greedy, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimum-initial-strength-to-defeat-all-monsters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Monsters are fought left to right. Range boosts give a temporary bonus that only helps decide whether a monster can be beaten. Beating monster `i` needs `strength + bonus[i] >= monsters[i]`, after which strength drops by `monsters[i]` (never below 0). Find the smallest starting strength that beats every monster.

## Idea

The bonus at each index is a sum over overlapping ranges, so build it once with a difference array.

Feasibility is monotone in the starting strength, so a binary search on the answer would work. But we can do better by reasoning backwards: let `need` be the smallest strength we must hold when we reach monster `i` so that the rest of the fight succeeds.

- To beat monster `i` we need `strength >= monsters[i] - bonus[i]`.
- Afterwards we hold `max(0, strength - monsters[i])`. If the next requirement is 0, the clamp already satisfies it. If it is positive, the clamp cannot help, so `strength >= need_next + monsters[i]`.

Hence `need_i = max(0, monsters[i] - bonus[i], need_next > 0 ? need_next + monsters[i] : 0)`, starting from `need = 0` after the last monster. The value at index 0 is the answer.

## Steps

1. Build `bonus` with a difference array over the boosts.
2. Scan `i` from `n - 1` down to `0`, updating `need` with the formula above.
3. Return `need` (64-bit: it can reach about `5 · 10^13`).

## Complexity

- **Time:** O(n + b) for `n` monsters and `b` boosts.
- **Space:** O(n) for the bonus array.
