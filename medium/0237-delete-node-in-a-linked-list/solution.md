# 237. Delete Node in a Linked List

**Difficulty:** Medium · **Tags:** Linked List · [Problem on LeetCode](https://leetcode.com/problems/delete-node-in-a-linked-list/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You get a reference to one node of a singly linked list, but not the head. The node is never the last one and all values are distinct. Change the list so that the node's value disappears from it: the list keeps the same order of the remaining values and is one shorter.

## Idea

The usual way to delete a node is to point its predecessor past it, but we cannot reach the predecessor: links only go forward. What we *can* change is the node itself and everything after it.

So instead of removing this node object, we remove the **next** one, after copying its value here. Seen from the head, the values now read as if the given node had been cut out. It works only because the node is guaranteed not to be the tail: the tail has no successor to take the place of.

The harness builds the list from `[values, nodeValue]`, passes only the node holding `nodeValue` and then compares the whole list from the original head.

## Steps

1. Copy `node.next.val` into `node.val`.
2. Set `node.next = node.next.next`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
