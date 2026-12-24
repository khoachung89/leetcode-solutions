# 3782. Last Remaining Integer After Alternating Deletion Operations

**Difficulty:** Hard · **Tags:** Math, Recursion · [Problem on LeetCode](https://leetcode.com/problems/last-remaining-integer-after-alternating-deletion-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Starting from the numbers `1..n`, alternately delete every second number going from the left (keep the first, drop the next, ...) and then every second number going from the right (keep the last, drop the one before it, ...), until one number is left. Return it.

## Idea

`n` can be as large as 10^15, so the list cannot be built. But the survivors are always an arithmetic progression `start, start + step, ...` with `count` terms:

- A left pass keeps terms 0, 2, 4, ...: `start` stays, `step` doubles.
- A right pass keeps the last term and every second one before it. If `count` is even, that drops the first term, so `start` moves up by one `step`; if `count` is odd, the first term survives. Either way `step` doubles.

In both cases `count` becomes `ceil(count / 2)`, so the loop runs about log₂ n times.

## Steps

1. Set `start = 1`, `step = 1`, `count = n`, and begin with a left pass.
2. While `count > 1`: on a right pass with even `count`, add `step` to `start`; double `step`; set `count = ceil(count / 2)`; switch direction.
3. Return `start`.

The answer needs a 64-bit integer in C#. In JavaScript every value stays below 2^53, so plain numbers are exact.

## Complexity

- **Time:** O(log n).
- **Space:** O(1).
