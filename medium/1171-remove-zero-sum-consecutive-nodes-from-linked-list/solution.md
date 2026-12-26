# 1171. Remove Zero Sum Consecutive Nodes from Linked List

**Difficulty:** Medium · **Tags:** Hash Table, Linked List · [Problem on LeetCode](https://leetcode.com/problems/remove-zero-sum-consecutive-nodes-from-linked-list/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Keep cutting out runs of consecutive nodes whose values add up to zero until no such run is left in the linked list, and return the head of what remains (possibly an empty list). Different cutting orders can leave different lists; any of them is accepted.

## Idea

Think in prefix sums. Put a dummy node with value 0 in front, and let `P(x)` be the sum of values from the dummy up to and including node `x`. A run of nodes strictly after `x` up to and including `y` sums to zero exactly when `P(x) == P(y)`.

So if a prefix sum occurs at several nodes, everything between the first and the last of them sums to zero and can go in one cut. Two passes do it:

1. Walk the list and record, for every prefix sum, the **last** node where it occurs (later nodes overwrite earlier ones).
2. Walk again from the dummy with a running sum `s`. Set `node.next = last[s].next`: this jumps over the whole zero-sum stretch up to the last node with the same sum. Then continue from the new `node.next`.

After the jump, the prefix sums of the kept nodes are all different (each sum value is used once, at the last node where it appears), so no zero-sum run survives. The kept nodes' prefix sums do not change, because everything skipped summed to zero.

## Steps

1. Create `dummy` with value 0 pointing at `head`.
2. Pass 1: running sum from `dummy`; store `last[sum] = node` for every node.
3. Pass 2: running sum from `dummy` again; at each node set `node.next = last[sum].next` and move to `node.next`.
4. Return `dummy.next`.

## Complexity

- **Time:** O(n), two passes.
- **Space:** O(n) for the map.
