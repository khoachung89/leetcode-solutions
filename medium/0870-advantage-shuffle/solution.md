# 870. Advantage Shuffle

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/advantage-shuffle/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Reorder the first array so that, compared position by position with the second array, it is strictly larger in as many positions as possible. Any order that reaches the maximum is accepted.

## Idea

This is the classic horse-racing strategy (Tian Ji's horse race). Face the opponent's values from the strongest down:

- If our strongest remaining value beats the opponent's current one, use it: no weaker value of ours could do better against anyone stronger, and this opponent is the hardest one left, so spending our best here costs nothing.
- If even our strongest cannot win, this opponent cannot be beaten by anything we have. Throw our weakest value at it and keep the strong ones for opponents we can still beat.

Sorting our values and walking two pointers (`lo` for the weakest unused, `hi` for the strongest unused) implements both moves in O(1) each. The opponent's positions are processed in decreasing value order, and each answer is written back at the opponent's original index.

An exchange argument shows the greedy is optimal: any optimal assignment can be rearranged, without losing a win, to match the greedy choice at the current strongest opponent.

## Steps

1. Sort a copy of `nums1` ascending; set `lo = 0`, `hi = n - 1`.
2. Sort the indexes of `nums2` by value, largest first.
3. For each index `i` in that order: if `a[hi] > nums2[i]`, put `a[hi]` at `i` and move `hi` down; otherwise put `a[lo]` at `i` and move `lo` up.
4. Return the filled array.

## Complexity

- **Time:** O(n log n) for the two sorts; the pass is O(n).
- **Space:** O(n) for the sorted copy, the index order and the result.
