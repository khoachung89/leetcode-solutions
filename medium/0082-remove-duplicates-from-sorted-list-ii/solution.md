# 82. Remove Duplicates from Sorted List II

**Difficulty:** Medium · **Tags:** Linked List, Two Pointers · [Problem on LeetCode](https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A sorted linked list is given. Remove every value that occurs more than once, all of its copies included, so only values that were unique remain. Return the (still sorted) list.

## Idea

Equal values form consecutive runs. A value survives only if its run has length one. Walk with a pointer `prev` to the last node we have decided to keep, and look at the run that starts at `prev.next`:

- If the run has one node, keep it: move `prev` forward.
- If it has two or more, skip past the whole run and link `prev.next` to the first node after it. `prev` stays where it is, because the next run still has to be checked.

The head itself may be removed (e.g. `[1, 1, 2]`), so a **dummy node** in front of the head gives `prev` a valid starting point and makes the answer simply `dummy.next`.

```
dummy -> 1 -> 2 -> 3 -> 3 -> 4 -> 4 -> 5
                   ^^^^^^^^^  ^^^^^^^^^   runs of length 2 are unlinked
dummy -> 1 -> 2 -> 5
```

## Steps

1. `dummy.next = head`, `prev = dummy`.
2. While `prev.next` exists, let `node = prev.next`:
   - If `node.next` has the same value: advance `node` until its value changes (or the list ends) and set `prev.next = node`.
   - Otherwise set `prev = node`.
3. Return `dummy.next`.

## Complexity

- **Time:** O(n), each node is visited a constant number of times.
- **Space:** O(1).
