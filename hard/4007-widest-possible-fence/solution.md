# 4007. Widest Possible Fence

**Difficulty:** Hard · **Tags:** Array, Hash Table, Counting, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/widest-possible-fence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each plank has a height. A fence piece is either one plank or two different planks glued end to end, and every piece of the fence must have the same height. Each plank is used at most once. Maximise the number of pieces.

## Idea

Fix the common height `H`. Planks of height exactly `H` are pieces on their own (pairing one would need a plank of height 0). Any other plank of value `v` can only be glued to a plank of value `H - v`, so the planks split into independent groups `{v, H - v}`: a group of two different values gives `min(cnt[v], cnt[H - v])` pieces, and a value with `2v = H` gives `cnt[v] // 2`. No value belongs to two groups for the same `H`.

Only heights that are a plank value or a sum of two plank values can be useful. Rather than trying each such `H` and scanning all values (cubic), turn it around: for every pair of distinct values `u <= v` (there are at most about 5 · 10^5 of them), add that pair's contribution to a running total for `H = u + v`. Every `H` then holds its full pairing count, and the answer is the best `pairs[H] + cnt[H]`, also allowing a height that only single planks reach.

## Steps

1. Count each plank value.
2. For every distinct value `u`: add `cnt[u] // 2` to `pairs[2u]`; for every larger distinct value `v`, add `min(cnt[u], cnt[v])` to `pairs[u + v]`.
3. Start with `best = max(cnt)` (a fence of single equal planks).
4. For every `H` in `pairs`, update `best` with `pairs[H] + cnt[H]`.

## Complexity

- **Time:** O(d^2) hash-map updates, with `d <= n <= 1000` distinct values.
- **Space:** O(d^2) for the per-height totals.
