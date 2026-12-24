# 3830. Longest Alternating Subarray After Removing At Most One Element

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/longest-alternating-subarray-after-removing-at-most-one-element/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A subarray is alternating when consecutive comparisons switch strictly between "up" and "down" (a single element counts). You may delete at most one element of the array first; return the longest alternating subarray you can then pick.

## Idea

Without a deletion this is a running-length scan. With one deletion, only deleting an element **inside** the chosen subarray matters, and then the subarray is "a run ending at `i - 1`" + "a run starting at `i + 1`" glued by the new comparison between `nums[i - 1]` and `nums[i + 1]`.

Precompute:

- `left[i]`: the longest alternating subarray ending at `i`;
- `right[i]`: the longest alternating subarray starting at `i`.

For a deleted index `i` (not an end), let `s` be the direction from `nums[i - 1]` to `nums[i + 1]`. If they are equal, no gluing is possible. Otherwise:

- the left part may use the whole `left[i - 1]` only if its last step (from `nums[i - 2]` to `nums[i - 1]`) has direction `-s`; if not, it can still contribute the single element `nums[i - 1]`;
- symmetrically, the right part uses `right[i + 1]` only if its first step has direction `-s`, else just `nums[i + 1]`.

The best of `max(left)` and all glued lengths is the answer. Every run's last (or first) step direction is fixed by the data, so taking the longest run is never worse than a shorter one with the same end.

## Steps

1. Fill `left` from the left: 1 after an equal pair, `left[i - 1] + 1` if the step flips direction, else 2.
2. Fill `right` from the right in the same way.
3. `best = max(left)`.
4. For each `1 <= i <= n - 2` with `nums[i - 1] != nums[i + 1]`, compute the two parts as above and update `best` with their sum.

## Complexity

- **Time:** O(n).
- **Space:** O(n).
