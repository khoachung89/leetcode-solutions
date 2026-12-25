# 202. Happy Number

**Difficulty:** Easy · **Tags:** Hash Table, Math, Two Pointers, Floyd's Cycle Finding Algorithm · [Problem on LeetCode](https://leetcode.com/problems/happy-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Repeatedly replace a positive number by the sum of the squares of its digits. Decide whether this process eventually reaches 1 (the number is "happy") or keeps going forever without reaching 1.

## Idea

The step function shrinks large numbers fast: any number with at most 10 digits maps to at most 10 · 81 = 810, and from there every value stays below a few hundred. So the sequence lives in a small finite set and must eventually repeat. It either gets stuck at 1 (since 1 maps to 1) or enters a cycle that does not contain 1.

Detecting "does this sequence enter a loop?" is exactly what Floyd's tortoise-and-hare does, as for a linked list with a cycle: move `slow` one step and `fast` two steps. If 1 is reached, `fast` gets there first; otherwise the two pointers meet inside the cycle.

## Steps

1. `step(x)` = sum of squares of the decimal digits of `x`.
2. `slow = n`, `fast = step(n)`.
3. While `fast != 1` and `slow != fast`: `slow = step(slow)`, `fast = step(step(fast))`.
4. Return `fast == 1`.

A hash set of seen values is the simpler alternative and also runs in a handful of steps; Floyd's version needs no extra memory.

## Complexity

- **Time:** O(log n) for the first step (number of digits), then a bounded number of steps on small values.
- **Space:** O(1).
