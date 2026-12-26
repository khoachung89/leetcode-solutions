# 1686. Stone Game VI

**Difficulty:** Medium · **Tags:** Array, Math, Greedy, Minimax, Sorting, Heap (Priority Queue), Game Theory, Zero-Sum Game · [Problem on LeetCode](https://leetcode.com/problems/stone-game-vi/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two players take turns picking any remaining stone; each stone is worth a different amount to each player. Alice moves first and both play optimally. Return 1 if Alice ends with more points, -1 if Bob does, 0 on a tie.

## Idea

Look at the score difference (Alice minus Bob). If Alice takes stone `i`, the difference rises by `a[i]`; if Bob gets it instead, it falls by `b[i]`. So the stone's real stake for either player is `a[i] + b[i]`: taking it gains your value and denies the opponent theirs. Both players therefore pick the stone with the largest `a + b` (an exchange argument shows swapping to any other stone cannot help). Sort by `a + b` descending and hand the stones out alternately.

## Steps

1. Sort the indexes by `a[i] + b[i]`, largest first.
2. Walk the order: even turns add `a[i]` to the difference, odd turns subtract `b[i]`.
3. Return the sign of the difference.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the index order.
