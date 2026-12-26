# 142. Linked List Cycle II

**Difficulty:** Medium · **Tags:** Hash Table, Linked List, Two Pointers, Floyd's Cycle Finding Algorithm · [Problem on LeetCode](https://leetcode.com/problems/linked-list-cycle-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the node where a linked list's loop begins (the first node reached twice when walking from the head), or null if there is no loop. The list must not be changed.

Tests write the list as `[values, pos]` like problem 141, and the expected answer is the **index** of the returned node in that list (`-1` for null). The harness compares by node identity, so duplicate values cannot hide a wrong answer.

## Idea

First detect the loop with slow (1 step) and fast (2 steps) pointers as in problem 141. Then use a distance argument. Let `a` be the distance from the head to the loop entry, `L` the loop length, and `b` how far past the entry the pointers meet. Fast has walked twice as far as slow, and the extra distance is a whole number of laps: `2(a + b) = a + b + kL`, so `a + b = kL`, i.e. `a = kL - b`. Walking `a` steps from the meeting point therefore lands exactly on the entry (it finishes the current lap and then goes round whole laps). So start one pointer at the head and one at the meeting point, move both one step at a time, and they meet at the entry.

## Steps

1. Run slow/fast until they meet; if `fast` reaches the end, return null.
2. Set `finder = head`. While `finder` is not `slow`, advance both by one.
3. Return `finder`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
