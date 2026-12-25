# 61. Rotate List

**Difficulty:** Medium · **Tags:** Linked List, Two Pointers · [Problem on LeetCode](https://leetcode.com/problems/rotate-list/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Shift a singly linked list to the right by `k` places: each step moves the last node to the front. Return the head of the shifted list. `k` may be much larger than the length.

## Idea

Rotating a list of length `L` by `L` places gives back the same list, so only `k % L` matters. Rotating right by `k` (now less than `L`) means the last `k` nodes move, as one block, in front of the others. So we only need to:

- find the node just before that block (the new tail, `L - k - 1` steps from the head),
- cut the list after it,
- attach the old tail to the old head.

One pass finds `L` and the old tail; a second, shorter pass finds the new tail. A two-pointer version (a leader `k` steps ahead) finds the cut point too, but it still needs `L` first to reduce `k`, so it saves nothing.

## Steps

1. If the list has 0 or 1 nodes, return it unchanged.
2. Walk to the last node, counting `length`.
3. `k = k % length`; if `k == 0`, return `head`.
4. Walk `length - k - 1` steps from `head` to reach `newTail`; `newHead = newTail.next`.
5. Set `newTail.next = null` and `tail.next = head`.
6. Return `newHead`.

## Complexity

- **Time:** O(L), at most two passes over the list.
- **Space:** O(1).
