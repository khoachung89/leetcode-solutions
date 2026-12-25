# 888. Fair Candy Swap

**Difficulty:** Easy · **Tags:** Array, Hash Table, Binary Search, Sorting · [Problem on LeetCode](https://leetcode.com/problems/fair-candy-swap/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two people each own some boxes of candy (given as box sizes) and their totals differ. Pick one box from each to trade so that both end up with the same total; return the two sizes. Any valid pair is accepted.

## Idea

If Alice gives a box of size `x` and receives `y`, her total becomes `sumA - x + y` and Bob's becomes `sumB - y + x`. Setting them equal gives `y - x = (sumB - sumA) / 2`, a fixed number `delta`. So for every `x` of Alice we only have to ask whether Bob owns a box of size `x + delta`, which a hash set answers in O(1).

## Steps

1. Compute `delta = (sum(bob) - sum(alice)) / 2`.
2. Put Bob's sizes in a hash set.
3. For each `x` in Alice's sizes, if `x + delta` is in the set, return `[x, x + delta]`.

## Complexity

- **Time:** O(a + b) for the sums, the set and the scan.
- **Space:** O(b) for the set.
