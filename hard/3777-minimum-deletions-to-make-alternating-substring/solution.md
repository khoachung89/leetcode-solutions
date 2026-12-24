# 3777. Minimum Deletions to Make Alternating Substring

**Difficulty:** Hard · **Tags:** String, Segment Tree · [Problem on LeetCode](https://leetcode.com/problems/minimum-deletions-to-make-alternating-substring/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string of `A`s and `B`s receives two kinds of queries: flip the letter at one index, or report the fewest deletions that would make a given substring alternate (no two equal neighbours).

## Idea

In a run of equal letters of length `t` we must delete `t - 1` of them, and nothing else needs deleting. Summed over runs, the answer is simply the number of adjacent equal pairs `(i, i+1)` with `l <= i < r`.

So keep `bad[i] = 1` when `s[i] == s[i+1]` in a Fenwick tree. A query is a range sum. A flip at `j` can change only `bad[j-1]` and `bad[j]`, so recompute those two and apply the differences.

## Steps

1. Build the Fenwick tree over `bad[0..n-2]`.
2. For a flip at `j`: note `bad[j-1]` and `bad[j]`, flip the letter, and update the tree by the change in each.
3. For a range query `[l, r]`: return the sum of `bad[l..r-1]`.

## Complexity

- **Time:** O((n + q) log n).
- **Space:** O(n) for the tree and the letters.
