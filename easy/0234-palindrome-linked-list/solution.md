# 234. Palindrome Linked List

**Difficulty:** Easy · **Tags:** Linked List, Two Pointers, Stack, Recursion · [Problem on LeetCode](https://leetcode.com/problems/palindrome-linked-list/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Check whether the values of a singly linked list read the same from front to back and from back to front.

## Idea

Copying the values into an array and comparing both ends works in O(n) extra space. To use O(1) extra space, note that a singly linked list can only be walked forward, so we make the second half walkable "backward" by reversing it in place:

- a slow pointer (1 step) and a fast pointer (2 steps) leave `slow` at the middle when `fast` runs out;
- reversing the list from `slow` onward gives a second head that walks from the last node toward the middle;
- walking both heads together compares the 1st value with the last, the 2nd with the second to last, and so on.

With an odd length the middle node ends up only in the reversed half, so the reversed half is the shorter-or-equal walk and we stop when it ends. Afterwards we reverse the second half again so the caller gets the list back unchanged.

## Steps

1. Move `slow` by one and `fast` by two until `fast` or `fast.next` is null.
2. Reverse the list starting at `slow`; call the new head `tail`.
3. Walk `head` and `tail` together while `tail` is not null; any mismatch means false.
4. Reverse from `tail` again to restore the list, then return the result.

## Complexity

- **Time:** O(n), a constant number of passes.
- **Space:** O(1) extra.
