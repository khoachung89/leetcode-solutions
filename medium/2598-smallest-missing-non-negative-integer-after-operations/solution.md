# 2598. Smallest Missing Non-negative Integer After Operations

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math, Greedy · [Problem on LeetCode](https://leetcode.com/problems/smallest-missing-non-negative-integer-after-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Any element may be shifted up or down by a fixed `value` as many times as you like. After choosing the shifts, the array's MEX is the smallest non-negative integer missing from it. Return the largest MEX you can achieve.

## Idea

Shifting by `value` never changes an element's remainder modulo `value`, and inside that remainder class it can reach every number. So an element is fully described by its remainder `r`, and it can become any of `r, r + value, r + 2*value, ...`. To reach MEX `m` we need to cover `0, 1, ..., m - 1`; number `i` needs a separate element with remainder `i % value`. Walk `m = 0, 1, 2, ...`, spending one element of class `m % value` each time; the first `m` whose class is empty is the answer. Mind negative numbers: take the remainder as `((x % value) + value) % value` in languages where `%` can be negative.

## Steps

1. Count elements per remainder class (normalised to `0 .. value - 1`).
2. `m = 0`; while `count[m % value] > 0`, decrement it and increment `m`.
3. Return `m`.

## Complexity

- **Time:** O(n + value); the loop runs at most `n` times.
- **Space:** O(value).
