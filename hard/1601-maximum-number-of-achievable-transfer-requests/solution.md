# 1601. Maximum Number of Achievable Transfer Requests

**Difficulty:** Hard · **Tags:** Array, Backtracking, Bit Manipulation, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-achievable-transfer-requests/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each request moves one employee from one building to another (possibly the same one). Pick as many requests as possible so that, after all chosen moves, every building ends up with exactly as many employees as before.

## Idea

A set of requests is valid exactly when every building has net change zero: as many chosen requests leave it as enter it. There are at most 16 requests, so trying every subset (at most 65,536) is affordable. Backtracking walks the include/skip decisions while keeping a running `balance` per building, so checking a finished subset only needs one pass over the buildings.

Pruning makes it faster: if the requests taken so far plus all requests still undecided cannot beat the best answer found, the branch is dropped. Trying "take" before "skip" finds large valid subsets early, which makes this cut fire often.

A request from a building to itself never changes any balance, so it is always taken; the search handles that naturally.

## Steps

1. Keep `balance[b]`, the net change for building `b`, all zero at first, and `best = 0`.
2. `dfs(i, taken)`: if `taken + (m - i) <= best`, return.
3. If `i == m`, the subset is complete: when every balance is zero, set `best = taken`.
4. Otherwise apply request `i` (`balance[from]--`, `balance[to]++`), recurse with `taken + 1`, undo it, and recurse without it.
5. Return `best`.

## Complexity

- **Time:** O(2^m · n) in the worst case, m ≤ 16 requests and n ≤ 20 buildings; pruning usually cuts most branches.
- **Space:** O(n + m) for the balances and the recursion stack.
