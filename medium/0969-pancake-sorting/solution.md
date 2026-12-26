# 969. Pancake Sorting

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/pancake-sorting/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array is a permutation of `1..n`, and the only allowed operation reverses a prefix of length `k`. Return a list of such `k` values (at most `10 * n` of them) that sorts the array. Any valid list is accepted.

## Idea

Think of a stack of pancakes: a flip can lift any top part and turn it over. Like selection sort, fix the array from the back. The largest value not yet placed is `size` (the array holds `1..n`). If it sits at index `i`, flipping the first `i + 1` items brings it to the front, and flipping the first `size` items then drops it at index `size - 1`. Later flips are shorter, so it never moves again. That is at most two flips per value, so at most `2n` flips, far below the `10n` limit. Skip a value already in place, and skip the first flip when it is already at the front.

## Steps

1. For `size = n` down to `2`:
   1. find the index `i` of the value `size`;
   2. if `i == size - 1`, continue;
   3. if `i > 0`, record and apply the flip `i + 1`;
   4. record and apply the flip `size`.
2. Return the recorded flips.

## Complexity

- **Time:** O(n^2): each round searches and reverses O(n) items.
- **Space:** O(1) besides the output (the input array is sorted in place along the way).
