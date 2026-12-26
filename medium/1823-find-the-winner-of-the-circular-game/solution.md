# 1823. Find the Winner of the Circular Game

**Difficulty:** Medium · **Tags:** Array, Math, Recursion, Queue, Simulation · [Problem on LeetCode](https://leetcode.com/problems/find-the-winner-of-the-circular-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Friends numbered 1 to n sit in a circle. Counting k positions clockwise (starting from the current friend) removes the friend counted last, and counting resumes from the next one. Return the number of the last friend left. This is the classic Josephus problem.

## Idea
A simulation with a list or queue costs O(n·k) or O(n²). Instead, number the friends from 0 and look at what happens after the first removal: the friend at index `k - 1` leaves, and the game continues with `n - 1` friends, starting from the one at index `k mod n`. So the survivor of the n-friend game is the survivor of the (n-1)-friend game, shifted by `k` around the circle: `J(n) = (J(n-1) + k) mod n`, with `J(1) = 0`. Run this recurrence upward from 1 to n.

## Steps
1. `w = 0` (the survivor when one friend is left).
2. For `i` from 2 to n: `w = (w + k) mod i`.
3. Return `w + 1` to convert back to 1-based numbering.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
