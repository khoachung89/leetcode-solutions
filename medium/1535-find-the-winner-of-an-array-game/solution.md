# 1535. Find the Winner of an Array Game

**Difficulty:** Medium · **Tags:** Array, Simulation · [Problem on LeetCode](https://leetcode.com/problems/find-the-winner-of-an-array-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The first two numbers of an array of distinct integers keep playing rounds: the larger one stays in front, the smaller one moves to the back. Report the number that is first to win `k` rounds in a row.

## Idea

There is no need to rotate the array. The front element is a "champion" that faces the remaining elements one by one in their original order, and a challenger who beats it becomes the new champion with a streak of one (it just won). So a single left-to-right scan replays the game. If nobody reaches `k` during that scan, the champion at the end is the overall maximum, and it will win every round from then on, so it is the answer even when `k` is huge.

## Steps

1. `champion = arr[0]`, `wins = 0`.
2. For every next element `x`: if `x > champion`, set `champion = x` and `wins = 1`; otherwise `wins += 1`.
3. As soon as `wins == k`, return `champion`.
4. After the loop, return `champion` (the maximum).

## Complexity

- **Time:** O(n), one pass regardless of `k`.
- **Space:** O(1).
