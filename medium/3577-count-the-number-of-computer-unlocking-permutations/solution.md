# 3577. Count the Number of Computer Unlocking Permutations

**Difficulty:** Medium · **Tags:** Array, Math, Brainteaser, Combinatorics · [Problem on LeetCode](https://leetcode.com/problems/count-the-number-of-computer-unlocking-permutations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Computer 0 starts unlocked. Computer `i` can be unlocked by an already unlocked computer `j < i` with a strictly smaller complexity. Count the orders in which all computers can be unlocked, modulo 1e9+7.

## Idea

Look at the least complex computer among indexes 1..n-1. If its complexity is at most `complexity[0]`, no computer at all is strictly less complex than it, so nothing can ever unlock it: the answer is 0. Otherwise every other computer is strictly more complex than computer 0, and computer 0 (index 0 is before everyone) can unlock any of them at any moment. Then every ordering of the other `n - 1` computers works.

So the answer is 0 if any `complexity[i] <= complexity[0]` for `i > 0`, and `(n - 1)!` otherwise.

## Steps

1. For `i` from 1 to n - 1: if `complexity[i] <= complexity[0]`, return 0.
2. Multiply `ans` by `i` modulo 1e9+7 along the way.
3. Return `ans`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
