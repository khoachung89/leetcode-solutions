# 1585. Check If String Is Transformable With Substring Sort Operations

**Difficulty:** Hard · **Tags:** String, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/check-if-string-is-transformable-with-substring-sort-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two digit strings `s` and `t` of equal length are given. One operation sorts any substring of `s` in ascending order. Decide whether some sequence of operations turns `s` into `t`.

## Idea

Any sort can be built from swaps of adjacent pairs where the larger digit stands on the left (bubble sort does exactly that), and each such swap is itself a sort of a length-2 substring. So the operation amounts to: a digit may move left past any **larger** digit, never past a smaller one. Equal digits never need to cross, so the k-th copy of digit `d` in `t` must be the k-th copy of `d` in `s`.

Build `t` from left to right. For `t[k] = d`, take the leftmost unused `d` in `s`, at index `i`. To bring it to the front of what is left, every unused digit standing before `i` must be larger than `d`. Because unused positions of each digit are kept in increasing order, it suffices to check, for every smaller digit `e < d`, whether its leftmost unused position lies before `i`. If one does, it is impossible; otherwise use that `d` and move on.

## Steps

1. For each digit, store its positions in `s` in a queue (increasing order).
2. For each character `d` of `t`: if `d`'s queue is empty, return `false`.
3. Let `i` be the front of `d`'s queue. If any smaller digit's queue has a front below `i`, return `false`.
4. Pop `i` from `d`'s queue and continue.
5. Return `true` once `t` is consumed.

## Complexity

- **Time:** O(10 · n): each character of `t` checks at most 10 queues.
- **Space:** O(n) for the stored positions.
