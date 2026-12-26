# 2960. Count Tested Devices After Test Operations

**Difficulty:** Easy · **Tags:** Array, Simulation, Counting · [Problem on LeetCode](https://leetcode.com/problems/count-tested-devices-after-test-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Walk through a list of device battery levels from left to right. A device whose battery is still positive gets tested, and testing it drains one unit from every device after it (never below zero). Report how many devices end up tested.

## Idea

There is no need to actually lower every later value. When we reach a device, its current battery equals its original value minus the number of devices tested so far (clamped at zero). So the device is tested exactly when `original - tested > 0`.

## Steps

1. Keep a counter `tested = 0`.
2. For each battery value `p`, if `p - tested > 0`, increment `tested`.
3. Return `tested`.

The clamp at zero does not matter: a value that would go negative is not positive either way.

## Complexity

- **Time:** O(n), one pass instead of the O(n^2) direct simulation.
- **Space:** O(1).
