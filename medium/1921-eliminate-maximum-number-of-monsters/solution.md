# 1921. Eliminate Maximum Number of Monsters

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/eliminate-maximum-number-of-monsters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Monsters walk toward a city at constant speeds. A weapon can kill one monster per minute, starting at minute 0, and the game is lost the moment a monster reaches the city before being shot. Return how many monsters can be killed.

## Idea
Only the arrival time of each monster matters: `ceil(dist / speed)` minutes. Shooting the monster that arrives soonest is always at least as good as any other choice (an exchange argument). With shots at minutes `0, 1, 2, ...`, the `t`-th monster in arrival order must arrive strictly after minute `t`. So the answer is the first minute `t` at which more than `t` monsters have already arrived (arrival time `<= t`), or `n` if that never happens.

Arrival times of `n` or more never matter, so instead of sorting we bucket the times `0 .. n-1` and scan them (a counting sort).

## Steps
1. For each monster compute `t = ceil(dist / speed)` with integer arithmetic; if `t < n`, increment `arrive[t]`.
2. Scan `t = 0 .. n-1`, keeping `arrived = arrive[0] + ... + arrive[t]`.
3. If `arrived > t`, a monster reaches the city before shot `t + 1` can be fired, so return `t`.
4. Otherwise return `n`.

## Complexity
- **Time:** O(n).
- **Space:** O(n) for the buckets.
