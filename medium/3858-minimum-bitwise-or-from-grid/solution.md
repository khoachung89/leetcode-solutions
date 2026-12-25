# 3858. Minimum Bitwise OR From Grid

**Difficulty:** Medium · **Tags:** Array, Greedy, Bit Manipulation, Matrix · [Problem on LeetCode](https://leetcode.com/problems/minimum-bitwise-or-from-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick one value from every row of a grid so that the bitwise OR of the picks is as small as possible, and return that OR.

## Idea

Comparing two ORs is decided by their highest differing bit, so the highest bits matter most: keeping bit 16 out of the result is worth more than everything below it. That suggests a greedy from the top bit down.

Keep a mask `forbidden` of bits we have already decided to keep out of the answer. For the current bit, ask: if we also forbid this bit, does every row still contain some value with none of the forbidden bits? If yes, forbid it (the answer will not contain it, and that beats any choice of lower bits). If no, the bit is unavoidable given the earlier decisions, so it goes into the answer and we do not forbid it.

At the end, picking from each row any value avoiding `forbidden` yields an OR that only uses allowed bits; and the greedy shows each allowed bit was truly forced, so the OR is exactly `answer`.

## Steps

1. `answer = 0`, `forbidden = 0`.
2. For `bit` from 16 down to 0 (values are below 2^17):
   - `trial = forbidden | (1 << bit)`;
   - if every row has a value `v` with `v & trial == 0`, set `forbidden = trial`;
   - otherwise add the bit to `answer`.
3. Return `answer`.

## Complexity

- **Time:** O(17 · m · n).
- **Space:** O(1).
