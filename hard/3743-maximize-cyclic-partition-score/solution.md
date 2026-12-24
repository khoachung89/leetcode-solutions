# 3743. Maximize Cyclic Partition Score

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/maximize-cyclic-partition-score/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array is circular. Cut it into at most `k` contiguous pieces (a piece may wrap from the end back to the start). A piece is worth its maximum minus its minimum; return the largest possible total worth.

## Idea

**1. Ranges become pairs.** A piece's range is the largest `|a[j] - a[i]|` over two of its positions. So a partition into at most `k` pieces is worth the same as the best choice of at most `k` pairs `(i < j)` with disjoint index spans, each scoring `|a[j] - a[i]|`: from a partition pick each piece's min/max pair; from pairs, stretch them into pieces covering everything (adding elements to a piece never lowers its range). On a straight array this is "buy and sell a stock at most `k` times, long or short" and has an O(n·k) DP:

- `free[t]`: best total with `t` pairs closed and none open;
- `up[t]`: a pair is open and will be closed by a larger value (holds `free[t] - a_i`);
- `down[t]`: a pair is open and will be closed by a smaller value (holds `free[t] + a_i`).

At each element first close (`free[t+1] = max(up[t] + x, down[t] - x)`), using only pairs opened earlier, then open new pairs from the old `free[t]`, so one element never both ends one pair and starts another.

**2. Breaking the circle.** Let `m` be a position of the global minimum and `S` the piece holding it, `S = A m B`. If `S`'s maximum lies in `A`, then `A m` alone has the same range, and `B` can be glued onto the following piece without lowering that piece's range. So there is an optimal partition with a cut right after `m`; symmetrically, if the maximum is in `B`, a cut right before `m`. Therefore it is enough to solve the straight array that starts at `m` and the one that starts right after `m`, and take the better result.

## Steps

1. Find the index `p` of a minimum.
2. Build the two rotations starting at `p` and at `p + 1`.
3. Run the long/short `k`-pair DP on each and return the larger value (64-bit).

## Complexity

- **Time:** O(n · k).
- **Space:** O(k).
