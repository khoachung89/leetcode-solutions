# 3821. Find Nth Smallest Integer With K One Bits

**Difficulty:** Hard · **Tags:** Math, Bit Manipulation, Combinatorics · [Problem on LeetCode](https://leetcode.com/problems/find-nth-smallest-integer-with-k-one-bits/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the `n`-th smallest positive integer whose binary form has exactly `k` ones. The answer is known to fit in 50 bits, while `n` itself can be as large as `2^50`, so listing candidates is out of the question.

## Idea

Decide the bits from the most significant one (bit 49) down, like reading a number off a sorted list. At bit `p`, with `k` ones still to place, the candidates that leave bit `p` at 0 put all `k` ones among the `p` lower bits: there are `C(p, k)` of them, and they are all smaller than any candidate that sets bit `p`.

- If `n <= C(p, k)`, the answer is among them: keep bit `p` at 0.
- Otherwise skip that whole block: set bit `p`, subtract `C(p, k)` from `n`, and place one fewer one below.

Stop when no ones remain. This is the classic "k-th combination in lexicographic order" walk.

## Steps

1. Build Pascal's triangle up to 50 (largest value `C(50, 25) ≈ 1.26e14`, safe in 64-bit and in a JS double).
2. For `p` from 49 down to 0 while `k > 0`: if `n > C(p, k)`, set bit `p`, `n -= C(p, k)`, `k -= 1`.
3. Return the built number.

In JavaScript and TypeScript, add `2^p` instead of shifting, since `<<` works on 32-bit integers.

## Complexity

- **Time:** O(50^2) for the table, O(50) for the walk.
- **Space:** O(50^2).
