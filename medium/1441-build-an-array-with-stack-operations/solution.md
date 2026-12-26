# 1441. Build an Array With Stack Operations

**Difficulty:** Medium · **Tags:** Array, Stack, Simulation · [Problem on LeetCode](https://leetcode.com/problems/build-an-array-with-stack-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Numbers 1, 2, 3, ... arrive in order and each can be pushed onto a stack; the top can be popped. List the push/pop operations that leave the stack holding exactly the given strictly increasing target, stopping as soon as it does.

## Idea

The stream only moves forward, and the target is increasing, so we take the numbers in order. Each number we read must be pushed (that is the only way to consume it). If it belongs to the target we keep it; if not, we pop it immediately so that it does not sit under later wanted numbers. Once the last target value has been pushed we stop, so `n` never needs to be reached.

## Steps

1. `cur = 1`.
2. For each target value `t`: while `cur < t`, emit `Push`, `Pop` and advance `cur`; then emit `Push` and advance `cur`.
3. Return the operations.

## Complexity

- **Time:** O(last target value), each number up to it produces one or two operations.
- **Space:** O(1) besides the output.
