# 1860. Incremental Memory Leak

**Difficulty:** Medium · **Tags:** Math, Simulation · [Problem on LeetCode](https://leetcode.com/problems/incremental-memory-leak/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two memory sticks start with given amounts of free memory. At second `i` (starting at 1) a program takes `i` units from whichever stick has more free memory, the first one on a tie. When the chosen stick cannot supply `i` units, the program crashes. Return the crash second and what is left on both sticks.

## Idea

Just simulate. The amounts taken are 1, 2, 3, ..., so after `k` seconds about `k^2 / 2` units are gone. With at most about 2^32 units in total, the loop runs fewer than about 10^5 times, which is cheap. No formula is needed.

## Steps

1. Start with `i = 1`.
2. Pick the stick with more free memory (the first on a tie).
3. If it has fewer than `i` units, stop; otherwise subtract `i` and increase `i`.
4. Return `[i, memory1, memory2]`.

## Complexity

- **Time:** O(sqrt(memory1 + memory2)), since the sum 1 + 2 + ... + k grows like k^2.
- **Space:** O(1).
