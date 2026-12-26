# 2358. Maximum Number of Groups Entering a Competition

**Difficulty:** Medium · **Tags:** Array, Math, Binary Search, Greedy · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-groups-entering-a-competition/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Split all students (each with a positive grade) into ordered groups so that each group has both a larger grade total and more members than the group before it. Return the largest possible number of groups.

## Idea

The member counts must strictly increase, so `k` groups need at least `1 + 2 + ... + k = k(k+1)/2` students. That bound is always reachable: sort the grades and cut them into consecutive groups of sizes 1, 2, ..., k, putting any leftover students in the last group. Each group has more members than the previous one, and every member of a later group is at least as large as every member of an earlier one, so its total is strictly larger too (grades are positive). The grades themselves therefore never matter; the answer is the largest `k` with `k(k+1)/2 <= n`.

## Steps

1. Let `n` be the number of students.
2. Increase `k` while `(k+1)(k+2)/2 <= n` (O(√n) steps; the closed form `floor((sqrt(8n+1) - 1) / 2)` or a binary search work as well).
3. Return `k`.

## Complexity

- **Time:** O(√n).
- **Space:** O(1).
