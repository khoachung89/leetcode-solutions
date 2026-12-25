# 3800. Minimum Cost to Make Two Binary Strings Equal

**Difficulty:** Medium · **Tags:** String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-make-two-binary-strings-equal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Two binary strings of equal length must become identical. Three priced operations are allowed: flip one bit of either string, swap two positions inside one string, or exchange the characters of the two strings at one position. Find the cheapest total.

## Idea
Only the mismatched positions matter, and there are just two kinds:
- type A: `s` has `0`, `t` has `1`;
- type B: `s` has `1`, `t` has `0`.

Ways to fix them:
- a single mismatch: flip it (`flipCost`);
- an A and a B together: swap the two positions inside `s`, which fixes both (`swapCost`), or flip both (`2 * flipCost`);
- two of the same type: exchange `s` and `t` at one of them, turning it into the other type, then swap (`crossCost + swapCost`), or flip both.

A pair of different types is never more expensive than a pair of the same type, and each pair costs at most two flips. So we pair as many A-B mismatches as possible, pair the leftovers (all of one type) two by two, and flip the last one if their count is odd. An exhaustive Dijkstra over all string states of small inputs agrees with this greedy.

## Steps
1. Count `a` (type A) and `b` (type B).
2. `mixed = min(a, b)` pairs at `min(2 * flipCost, swapCost)` each.
3. `rest = |a - b|`: `rest / 2` pairs at `min(2 * flipCost, swapCost + crossCost)` and `rest % 2` flips.
4. Return the sum (64-bit: the costs can reach 10^9 each).

## Complexity
- **Time:** O(n).
- **Space:** O(1).
