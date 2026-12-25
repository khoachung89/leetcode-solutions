# 24. Swap Nodes in Pairs

**Difficulty:** Medium · **Tags:** Linked List, Recursion · [Problem on LeetCode](https://leetcode.com/problems/swap-nodes-in-pairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Exchange every two neighbouring nodes of a linked list (1st with 2nd, 3rd with 4th, and so on) by relinking the nodes, not by changing their values. A trailing odd node stays where it is.

## Idea

Swapping one pair only touches three links: the link into the pair, the link between the two nodes, and the link out of the pair. Keep a pointer `prev` to the node just before the current pair; a dummy node in front of the head gives the first pair such a predecessor too.

With `first = prev.next` and `second = first.next`:

```
prev -> first -> second -> rest
prev -> second -> first -> rest
```

After the swap, `first` is the last node of the pair, so it becomes the `prev` for the next pair.

## Steps

1. Create `dummy` pointing at `head`; set `prev = dummy`.
2. While `prev.next` and `prev.next.next` both exist:
   - `first = prev.next`, `second = first.next`.
   - `first.next = second.next`; `second.next = first`; `prev.next = second`.
   - `prev = first`.
3. Return `dummy.next`.

The order of the three assignments matters: save `second.next` into `first.next` before `second.next` is overwritten.

## Complexity

- **Time:** O(n).
- **Space:** O(1). (The recursive version, `swap the first two, recurse on the rest`, uses O(n) stack.)
