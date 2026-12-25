# 3771. Total Score of Dungeon Runs

**Difficulty:** Medium · **Tags:** Array, Binary Search, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/total-score-of-dungeon-runs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A hero with `hp` health may start at any room `i` and walk through rooms `i..n-1`. Entering room `j` costs `damage[j]` health, and the room scores a point if the remaining health is at least `requirement[j]`. Add up the points over every possible starting room.

## Idea

Simulating every start is O(n²). Turn it around and ask, for each room `j`, how many starting rooms make it score. With prefix sums `pre`, starting at `i` leaves `hp - (pre[j+1] - pre[i])` health after room `j`, so room `j` scores exactly when `pre[i] >= pre[j+1] + requirement[j] - hp`.

Damage is positive, so `pre` is increasing, and the valid starts `i <= j` form a suffix of `0..j`. A binary search finds where it begins.

## Steps

1. Build prefix sums `pre` of the damage.
2. For each room `j`, compute the threshold `pre[j+1] + requirement[j] - hp`.
3. Binary search the first `i` in `0..j` with `pre[i] >=` threshold and add `j + 1 - i`.

The total can reach about n²/2, so it needs a 64-bit integer.

## Complexity

- **Time:** O(n log n): one binary search per room.
- **Space:** O(n) for the prefix sums.
