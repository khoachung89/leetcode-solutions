# 754. Reach a Number

**Difficulty:** Medium · **Tags:** Math, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/reach-a-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Starting at 0 on a number line, move `i` units left or right on the `i`-th move. Find the fewest moves after which you can stand exactly on the target.

## Idea

The line is symmetric, so solve for `|target|`. With `k` moves all to the right we reach `S = 1 + 2 + ... + k`. Turning move `j` around subtracts `2j`, so every reachable position after `k` moves has the same parity as `S`, and any even amount up to `2S` can be removed (each even number `2m` with `m <= k` is one flip; larger ones split into several distinct flips). So `k` works exactly when `S >= target` and `S - target` is even. The first `k` with `S >= target` fails the parity test at most twice in a row: adding `k + 1` and then `k + 2` changes the parity within two steps.

## Steps

1. Replace `target` by its absolute value.
2. Increase `k` and add it to `S` while `S < target` or `S - target` is odd.
3. Return `k`.

## Complexity

- **Time:** O(sqrt(target)): `S` grows quadratically in `k`, so the loop runs about `sqrt(2 * target)` times.
- **Space:** O(1).
