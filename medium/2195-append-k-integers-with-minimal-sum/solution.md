# 2195. Append K Integers With Minimal Sum

**Difficulty:** Medium · **Tags:** Array, Math, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/append-k-integers-with-minimal-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick `k` distinct positive integers that do not already occur in `nums`, as cheaply as possible, and return their total.

## Idea

Greedily, the best choice is the `k` smallest positive integers missing from `nums`. With `k` up to 10^8 we cannot list them one by one, but we can count them in bulk.

Start by assuming the answer is `1 + 2 + ... + k = k(k+1)/2`, the window `[1, top]` with `top = k`. Now go through the distinct values of `nums` in increasing order. A value `x <= top` sits inside the window, so it cannot be used: drop it from the sum and pull in the next number after the window, `top + 1`. The sum changes by `(top + 1) - x` and `top` grows by 1. If `top + 1` is itself in `nums`, it is the very next distinct value in the sorted order, so the next iteration swaps it out in turn; when the loop stops, the window holds only free numbers. As soon as a value is larger than `top`, every later value is too, so we stop.

Duplicates must be removed first, otherwise one taken value would be "swapped out" twice.

## Steps

1. `total = k(k+1)/2`, `top = k`.
2. For each distinct `x` of `nums` in increasing order: if `x > top`, stop; otherwise `total += top + 1 - x` and `top += 1`.
3. Return `total` (a 64-bit value).

## Complexity

- **Time:** O(n log n) for sorting the distinct values.
- **Space:** O(n) for the set of distinct values.
