# 19. Remove Nth Node From End of List

**Difficulty:** Medium · **Tags:** Linked List, Two Pointers · [Problem on LeetCode](https://leetcode.com/problems/remove-nth-node-from-end-of-list/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Delete the node that is `n` places from the tail of a singly linked list (n = 1 means the last node) and return the head of the shortened list.

## Idea

We could count the length first and then walk to the right spot, but one pass is enough. Start two pointers together and move `fast` ahead by `n` nodes. From then on move both one step at a time; when `fast` reaches the last node, `slow` is exactly one node before the one to delete.

A dummy node placed before the head makes the "delete the first node" case behave like every other case, since there is always a predecessor.

## Steps

1. Create `dummy` with `dummy.next = head`; set `fast = slow = dummy`.
2. Advance `fast` by `n` nodes.
3. While `fast.next` exists, advance both `fast` and `slow`.
4. Unlink the target: `slow.next = slow.next.next`.
5. Return `dummy.next` (which changes if the head itself was removed).

## Complexity

- **Time:** O(L) for a list of length L, a single pass.
- **Space:** O(1).
