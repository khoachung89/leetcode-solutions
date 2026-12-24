# 1776. Car Fleet II

**Difficulty:** Hard · **Tags:** Array, Math, Stack, Heap (Priority Queue), Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/car-fleet-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cars drive the same way along a line, listed from back to front with their positions and speeds. When a car reaches the car in front, the two continue together at the slower speed. For every car, report when it first hits the car in front of it, or `-1` if it never does.

## Idea

A car's fate depends only on the cars ahead, so process from the front car backwards and keep a stack of candidates: cars ahead that the current car might be the first to reach.

For car `i`, look at the top car `j`:

- If `i` is not faster than `j`, it never reaches `j`; and since a fleet only ever slows down to its slowest member, `j`'s later fleet is no faster than `j`, so `j` is useless to `i` and to every car behind `i`. Pop it.
- Otherwise `i` would reach `j` at `t = (pos_j - pos_i) / (speed_i - speed_j)` if `j` kept its speed. If `j` collides earlier than `t`, then `j` has already slowed into the fleet ahead, so the real target is further up the stack. Pop `j` and retry.
- Otherwise `t` is the answer for `i`.

Push `i` afterwards. Each car is pushed and popped at most once.

Why popping is safe for cars further back: a car `k` behind `i` reaches `i` before it can reach anything `i` was blocking, and after that point `i`'s own fleet follows the path already checked.

## Steps

1. `answer = [-1] * n`, empty stack.
2. For `i` from `n - 1` down to `0`: pop while the top is not slower than `i`, or `i` would reach it only after it has already collided. If the stack is not empty, `answer[i]` is the meeting time with the top. Push `i`.
3. Return `answer`.

## Complexity

- **Time:** O(n), amortised over the stack.
- **Space:** O(n) for the stack.
