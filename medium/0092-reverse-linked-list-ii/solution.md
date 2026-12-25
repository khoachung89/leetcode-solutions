# 92. Reverse Linked List II

**Difficulty:** Medium · **Tags:** Linked List · [Problem on LeetCode](https://leetcode.com/problems/reverse-linked-list-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a singly linked list and two 1-based positions `left <= right`, reverse only the nodes from position `left` to position `right` and return the head of the resulting list. It should be done in one pass.

## Idea

Walk to `before`, the node just ahead of position `left` (a dummy head makes this work when `left = 1`). Call the node at `left` `first`. While reversing, `first` will slide to the end of the section, and each node behind it is lifted out and inserted right after `before`, i.e. at the front of the section. After `right - left` such moves the section is reversed and both ends are already connected to the rest of the list.

For `1 2 3 4 5` with `left = 2`, `right = 4`: `1 [2 3 4] 5` becomes `1 [3 2 4] 5`, then `1 [4 3 2] 5`.

## Steps

1. Create `dummy -> head` and move `before` forward `left - 1` times.
2. `first = before.next`.
3. Repeat `right - left` times:
   - `moved = first.next`
   - `first.next = moved.next` (unlink `moved`)
   - `moved.next = before.next`, `before.next = moved` (insert at the front of the section)
4. Return `dummy.next`.

## Complexity

- **Time:** O(right), one walk to the section and one pass through it.
- **Space:** O(1).
