# 3948. Lexicographically Maximum MEX Array

**Difficulty:** Hard · **Tags:** Array, Hash Table, Greedy, Queue · [Problem on LeetCode](https://leetcode.com/problems/lexicographically-maximum-mex-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Cut the array into consecutive non-empty pieces from left to right and write down the MEX (smallest missing non-negative integer) of each piece. Among all ways to cut, return the lexicographically largest list of MEX values (a longer list wins when one is a prefix of the other).

## Idea
Greedy, piece by piece.
- **First value.** The MEX of a prefix can only grow as the prefix gets longer, so the largest possible first value is the MEX of the whole remaining array, call it `M`.
- **If `M = 0`** (no zero is left), every piece has MEX 0, so the best is to make as many pieces as possible: one zero per remaining element.
- **If `M > 0`**, several cut points give `M`; take the **shortest** prefix that contains all of `0..M-1`. Why the shortest? Let `best(s)` be the best list for the suffix starting at `s`. Then `best(s) >= best(s + 1)`: take the optimal cutting of the suffix at `s + 1` and glue element `s` onto its first piece; the first MEX can only grow and the rest is unchanged. So leaving a longer remainder is never worse.

Precompute the MEX of every suffix right to left (it never decreases, so a single pointer moving up works). Then scan forward: inside a piece, mark values below `M` as seen (a stamp array avoids clearing it between pieces) until all `M` are present. Every element is scanned once. Values above `n + 1` can never affect a MEX, so they are skipped in the tables.

## Steps
1. Compute `suf[i]` = MEX of `nums[i..]` from right to left.
2. At position `i`, let `M = suf[i]`. If `M == 0`, output 0 and move one step.
3. Otherwise extend from `i` until all of `0..M-1` have been seen, output `M`, and continue after the piece.

## Complexity
- **Time:** O(n).
- **Space:** O(n) for the suffix MEX and the stamp array.
