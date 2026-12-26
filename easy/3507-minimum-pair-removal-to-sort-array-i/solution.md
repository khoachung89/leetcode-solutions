# 3507. Minimum Pair Removal to Sort Array I

**Difficulty:** Easy · **Tags:** Array, Hash Table, Linked List, Heap (Priority Queue), Simulation, Doubly-Linked List, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/minimum-pair-removal-to-sort-array-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Repeatedly merge the adjacent pair with the smallest sum (the leftmost one on ties) into a single element holding their sum. Count how many merges are needed before the array is non-decreasing. The array has at most 50 elements.

## Idea

The rule is fully deterministic, so there is nothing to choose: just play it out. With at most 50 elements there are at most 49 merges, and each merge needs one scan to find the pair and one scan to test sortedness, so a direct simulation is tiny. (The large version, 3510, needs a linked list and a heap.)

## Steps

1. While some neighbour pair is out of order, scan for the leftmost pair with the smallest sum.
2. Replace the two elements by their sum and count one operation.
3. Return the count once the array is non-decreasing.

## Complexity

- **Time:** O(n^2) overall (at most n merges, each with O(n) scans), fine for n <= 50.
- **Space:** O(n) for the working copy.
