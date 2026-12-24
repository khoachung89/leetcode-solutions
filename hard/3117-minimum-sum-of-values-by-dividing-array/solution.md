# 3117. Minimum Sum of Values by Dividing Array

**Difficulty:** Hard · **Tags:** Array, Binary Search, Dynamic Programming, Bit Manipulation, Segment Tree, Queue · [Problem on LeetCode](https://leetcode.com/problems/minimum-sum-of-values-by-dividing-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut `nums` into exactly `m` consecutive non-empty pieces so that the bitwise AND of piece `j` equals `andValues[j]`. The value of a piece is its last element. Return the smallest possible sum of the pieces' values, or `-1` if no such cut exists.

## Idea

Walk the array once and keep every useful partial state: "pieces `0..j-1` are closed, piece `j` is open and its AND so far is `a`", with the smallest sum of closed pieces for that state. The key observation is that, for a fixed end position, the AND of a piece ending there can take only about 17 distinct values (each extension can only clear bits, and values are below 2^17). So for each `j` there are only a handful of possible `a`, and the state space is about `n · m · 17`.

When the next value `x` arrives, the open piece's AND becomes `a & x`. If that has lost a bit that `andValues[j]` needs, the state is dead forever (bits never come back). Otherwise the piece can stay open, and if `a & x` equals `andValues[j]` it can also close here, adding `x` to the sum and starting piece `j + 1` with all bits set.

## Steps

1. `cur[j]` maps the open piece's AND to the best sum; start with `cur[0] = {all ones: 0}`.
2. For each `x`, build `nxt` from `cur`: for every `j < m` and `(a, cost)` in `cur[j]`, let `na = a & x`.
   - Skip if `na & andValues[j] != andValues[j]`.
   - Keep open: `nxt[j][na] = min(.., cost)`.
   - If `na == andValues[j]`, close: `nxt[j + 1][all ones] = min(.., cost + x)`.
3. States with all `m` pieces closed are not carried to the next element (an extra element would have no piece).
4. After the last element, the answer is `cur[m][all ones]`, or `-1` if missing.

## Complexity

- **Time:** O(n · m · log V), with `V` the largest value (about 17 distinct ANDs per piece).
- **Space:** O(m · log V) for the two layers.
