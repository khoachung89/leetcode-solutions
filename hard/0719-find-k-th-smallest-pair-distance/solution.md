# 719. Find K-th Smallest Pair Distance

**Difficulty:** Hard · **Tags:** Array, Two Pointers, Binary Search, Sorting · [Problem on LeetCode](https://leetcode.com/problems/find-k-th-smallest-pair-distance/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given an array of integers and a rank k, consider the absolute differences of all pairs of positions; return the k-th smallest of those differences.

## Idea

There are about n²/2 pairs, too many to list. Instead, guess a distance `d` and ask "how many pairs are at most `d` apart?". That count only grows as `d` grows, so we can binary search for the smallest `d` whose count reaches k. After sorting, the count for a fixed `d` takes one sliding-window pass.

## Steps

1. Sort the array.
2. Binary search `d` in `[0, max - min]`.
3. For a candidate `d`, move a `right` pointer over the array and advance `left` while `a[right] - a[left] > d`; every index in `[left, right)` pairs with `right`, so add `right - left`.
4. If the count is at least k, the answer is `d` or smaller (`hi = mid`); otherwise it is larger (`lo = mid + 1`).
5. When `lo == hi`, that value is the k-th smallest distance (it is always a real distance, because it is the smallest `d` with enough pairs).

## Complexity

- **Time:** O(n log n + n log W), where W is the value range
- **Space:** O(n) for the sorted copy (O(1) if sorting in place)
