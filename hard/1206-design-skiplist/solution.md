# 1206. Design Skiplist

**Difficulty:** Hard · **Tags:** Linked List, Design · [Problem on LeetCode](https://leetcode.com/problems/design-skiplist/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a skip list from scratch (no built-in ordered structures) supporting `search`, `add` and `erase` of integers, duplicates allowed, each in expected O(log n).

## Idea

A skip list is a stack of sorted linked lists. Level 0 holds every value; each node also appears on the next level with probability 1/2, so level `i` holds about `n / 2^i` nodes and acts as an "express lane" over the one below. A search starts at the top level of a sentinel head, runs right while the next value is smaller than the target, then drops one level. The nodes where it dropped (`update[i]`) are exactly the predecessors on every level, which is all `add` and `erase` need to splice a node in or out.

## Steps

1. Keep a head sentinel with `MAX_LEVEL = 16` forward pointers and the current number of used levels.
2. `predecessors(x)`: from the top used level down to 0, advance while `next.val < x`, record the node in `update[level]`.
3. `search(x)`: the level-0 successor of `update[0]` must exist and equal `x`.
4. `add(x)`: draw a height by flipping coins (height 1, +1 while a coin lands heads, capped); splice the new node after `update[i]` on each of its levels. Unused upper levels already point at head in `update`.
5. `erase(x)`: if `update[0].next[0]` holds `x`, unlink it on every level where `update[i]` points to it, then shrink the used level count while the top level is empty. Return whether a node was removed.

## Complexity

- **Time:** expected O(log n) per operation.
- **Space:** expected O(n): on average each value has 2 forward pointers.
