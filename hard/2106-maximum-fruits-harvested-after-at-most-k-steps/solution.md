# 2106. Maximum Fruits Harvested After at Most K Steps

**Difficulty:** Hard · **Tags:** Array, Binary Search, Sliding Window, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximum-fruits-harvested-after-at-most-k-steps/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Fruit piles sit at distinct positions on a number line, given sorted by position. Starting at `startPos`, you may walk at most `k` unit steps left or right and collect every pile you stand on. Return the most fruit you can collect.

## Idea

Whatever route you take, the fruit you collect is a contiguous range of piles `[left, right]`. The cheapest way to cover that range turns around at most once: go first to the nearer end, then sweep across to the other. So the cost of a range is `(right - left) + min(|startPos - left|, |right - startPos|)`, which also works when both ends are on the same side of the start. This cost only grows as `right` moves right and only shrinks as `left` moves right, so a sliding window over the sorted piles finds the best range: extend `right`, then drop piles from the left while the cost exceeds `k`.

## Steps

1. Keep a window `[l, r]` over the piles and the fruit inside it.
2. For each `r`, add pile `r`; while `l <= r` and the range from pile `l` to pile `r` costs more than `k` steps, remove pile `l`.
3. Track the largest window total (an empty window counts as 0).

## Complexity

- **Time:** O(n): each pile enters and leaves the window once.
- **Space:** O(1).
