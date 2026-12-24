# 2612. Minimum Reverse Operations

**Difficulty:** Hard · **Tags:** Array, Hash Table, Breadth-First Search, Union-Find, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/minimum-reverse-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array of length `n` holds a single 1 at position `p`. One move reverses a window of length `k`; the 1 must never land on a banned position. For every position, return the fewest moves to bring the 1 there, or -1 if impossible.

## Idea

This is a shortest-path BFS over positions, but each position has up to `k` neighbours, so a plain BFS costs O(n * k). Look at the neighbours more closely: reversing the window starting at `s` (with `s <= i <= s + k - 1`) sends `i` to `2s + k - 1 - i`. As `s` ranges over `[max(0, i - k + 1), min(i, n - k)]`, the targets form an arithmetic sequence with step 2 from `lo = 2 * max(0, i - k + 1) + k - 1 - i` to `hi = 2 * min(i, n - k) + k - 1 - i`, all of the same parity.

Every position is discovered at most once, so we only need to enumerate the *unvisited* positions of the right parity in `[lo, hi]` quickly. A "next unvisited" pointer array (union-find with path compression, linking `j` to `j + 2` when `j` is taken) jumps straight over visited and banned positions. Each position is removed once, so the BFS is nearly linear.

## Steps

1. `nxt[j] = j` for `j` in `0..n+1` (`n` and `n + 1` are sentinels, one per parity).
2. Mark `p` and the banned positions as removed (`nxt[j] = j + 2`). `ans[p] = 0`.
3. BFS from `p`: for position `i`, compute `lo` and `hi`; for `j = find(lo)` while `j <= hi`: set `ans[j] = ans[i] + 1`, enqueue it, remove it, then `j = find(j + 2)`.
4. Unreached positions keep -1.

## Complexity

- **Time:** O(n log n) at worst and nearly linear in practice: each position is removed once, and path compression keeps the pointer jumps short.
- **Space:** O(n).
