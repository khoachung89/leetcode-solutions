# 2897. Apply Operations on Array to Maximize Sum of Squares

**Difficulty:** Hard · **Tags:** Array, Hash Table, Greedy, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/apply-operations-on-array-to-maximize-sum-of-squares/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You may repeatedly pick two entries of the array and replace them by their bitwise AND and their bitwise OR. After any number of such moves, choose `k` entries and add up their squares. Return the largest possible total modulo `10^9 + 7`.

## Idea

Look at one bit position. Replacing `(a, b)` by `(a & b, a | b)` never changes how many entries have that bit set: if both had it, both keep it; if one had it, it moves to the OR result; if neither, still none. So for each bit the **count** is invariant, and with enough moves the bits can be pushed around freely: they can be stacked onto as few entries as possible.

Which arrangement maximises the sum of `k` squares? Squares reward concentration: for values `u >= v` and a bit worth `w` that sits on `v` but not on `u`, moving it to `u` changes the sum by `(u+w)^2 + (v-w)^2 - u^2 - v^2 = 2w(u - v + w) > 0`. So it is always better to give every available bit to the biggest number first.

That gives the greedy: build the first number by taking one copy of every bit whose count is still positive, decrement those counts, and repeat `k` times. Each built number is the largest possible given what is left.

## Steps

1. For each bit `0..30`, count how many entries have it set.
2. Repeat `k` times: start from `v = 0`; for every bit with a positive count, set it in `v` and decrement the count. Add `v^2` to the total modulo `10^9 + 7`.
3. Return the total.

## Complexity

- **Time:** O((n + k) * 31).
- **Space:** O(31) for the bit counts.

Note: `v` can be close to `2^30`, so `v^2` exceeds 2^53; JS/TS square in `BigInt`, C# reduces `v` modulo `10^9 + 7` before squaring in `long`.
