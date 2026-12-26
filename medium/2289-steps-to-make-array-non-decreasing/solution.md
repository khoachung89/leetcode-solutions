# 2289. Steps to Make Array Non-decreasing

**Difficulty:** Medium · **Tags:** Array, Linked List, Dynamic Programming, Stack, Monotonic Stack, Simulation · [Problem on LeetCode](https://leetcode.com/problems/steps-to-make-array-non-decreasing/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In one step, every element that is strictly smaller than its left neighbour is deleted at the same time. Count the steps until the array stops changing (becomes non-decreasing).

## Idea

Simulating round by round can take O(n^2). Instead, compute for every element the step at which it disappears (0 if it never does); the answer is the largest of these.

An element `x` is eaten by the nearest value on its left that is **greater** than `x`. The elements between them are all `<= x`, so `x` cannot be touched while any of them is still standing; once the last of them is gone, `x` sits right next to the greater value and is deleted in the very next step. So:

`step(x) = 1 + max(step of the elements between x and its previous greater value)`, with the max of an empty set being 0, and `step(x) = 0` if there is no greater value on the left.

A decreasing monotonic stack gives both pieces at once: when `x` arrives, it pops every value `<= x` (exactly the elements in between that still matter) and takes the maximum of their steps; whatever remains on top is the previous greater value.

## Steps

1. Keep a stack of pairs `(value, step)`, values strictly decreasing from bottom to top.
2. For each `x`: set `steps = 0`; while the top value is `<= x`, pop it and set `steps = max(steps, its step)`.
3. If the stack is now empty, `x` survives: `steps = 0`. Otherwise `steps += 1`.
4. Update the answer with `steps` and push `(x, steps)`.
5. Return the answer.

## Complexity

- **Time:** O(n), each element is pushed and popped at most once.
- **Space:** O(n) for the stack.
