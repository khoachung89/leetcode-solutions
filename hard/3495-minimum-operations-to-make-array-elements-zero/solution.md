# 3495. Minimum Operations to Make Array Elements Zero

**Difficulty:** Hard · **Tags:** Array, Math, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-array-elements-zero/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each query `[l, r]` describes the array `l, l+1, ..., r`. One operation picks two elements and replaces each with its value divided by 4 (rounded down). Find the fewest operations that turn the whole array into zeros, and return the sum of these minimums over all queries.

## Idea

Look at each number separately: `x` needs `steps(x) = floor(log4 x) + 1` divisions to reach zero, and dividing in a different order changes nothing. An operation performs two such divisions on two different elements. So with `S` total divisions we need at least `ceil(S / 2)` operations, and for these consecutive ranges this bound is always reachable: no single number holds more than half of all the steps, so the divisions can always be paired across different elements.

What remains is computing `S` fast. All numbers in `[4^(k-1), 4^k - 1]` need exactly `k` steps, so `steps` is a staircase with only about 16 stairs up to 10^9. A prefix function `F(n) = sum of steps(x) for x in 1..n` walks the stairs, and `S = F(r) - F(l - 1)`.

## Steps

1. `F(n)`: for `k = 1, 2, ...`, add `k` times the size of `[4^(k-1), min(n, 4^k - 1)]`.
2. For each query, `S = F(r) - F(l - 1)` and add `(S + 1) / 2` to the answer.
3. Use 64-bit integers for the totals.

## Complexity

- **Time:** O(q · log4 r).
- **Space:** O(1).
