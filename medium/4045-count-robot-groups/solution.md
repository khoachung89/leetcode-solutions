# 4045. Count Robot Groups

**Difficulty:** Medium · **Tags:** Array, Stack, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/count-robot-groups/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Robots move right at constant speeds. When two robots or groups come within `distance`, they merge, and the group then moves exactly like its rightmost robot. Count the groups left at the end.

## Idea
A group is just its front robot (the leader), whose path never changes, and robots on the left never affect anything on their right. So go from right to left. For robot `i`, the group directly ahead is led at time `t` by the nearest robot to its right that has not yet been absorbed. If robot `j` is absorbed at time `T[j]`, those leaders form a chain `j1, j2, ...` with increasing absorption times: `j1` leads during `[0, T[j1]]`, `j2` during `[T[j1], T[j2]]`, and so on. Keep that chain on a stack.

On each interval the gap to the leader is linear in time, so robot `i` is caught on it either at the interval's start (gap already within `distance`) or, if it is faster, at `(gap - distance) / (speed difference)`, provided that is not after the interval's end. Leaders whose interval ends before robot `i` merges are popped; they are hidden for every robot further left too. Absorption times are compared as exact fractions, so simultaneous merges are handled correctly. Robots that are never absorbed are the final groups.

## Steps
1. Scan `i` from right to left with `start = 0`.
2. While the stack is non-empty, with `j` on top: test the gap at `start`; else, if `speed[i] > speed[j]`, test the catch time against `T[j]`. On a hit, record `T[i]`, pop `j` if it vanishes at that same moment, and stop. Otherwise pop `j` and set `start = T[j]`.
3. If robot `i` is never absorbed, clear the stack. Push `i`.
4. Return the number of robots with no absorption time.

## Complexity
- **Time:** O(n), each robot is pushed and popped once.
- **Space:** O(n).
