# 846. Hand of Straights

**Difficulty:** Medium · **Tags:** Array, Hash Table, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/hand-of-straights/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a hand of cards (integers) and a group size, decide whether the whole hand can be split into groups of that size where each group is a run of consecutive values.

## Idea

Look at the smallest card still in hand. No group can contain a smaller card, so this card must be the *first* card of its group, and that group is forced: smallest, smallest + 1, ..., smallest + size - 1. If the smallest value appears `c` times, all `c` copies start such a group. Taking the forced groups greedily, value by value in sorted order, either uses up the hand or hits a missing card, which proves no split exists.

## Steps

1. If the hand size is not a multiple of the group size, return false.
2. Count each value and sort the distinct values.
3. For each value `x` in increasing order with count `c > 0`: for every `v` in `x .. x + size - 1`, if fewer than `c` copies of `v` remain, return false; otherwise subtract `c`.
4. Return true.

## Complexity

- **Time:** O(n log n) for sorting. The subtractions are O(n) in total: each start with `c > 0` touches `size` values but also removes at least `size` cards.
- **Space:** O(n) for the counts.
