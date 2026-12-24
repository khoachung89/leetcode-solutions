# 1172. Dinner Plate Stacks

**Difficulty:** Hard · **Tags:** Hash Table, Stack, Design, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/dinner-plate-stacks/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a row of stacks that all share one capacity. A push goes onto the leftmost stack that still has room (opening a new stack on the right when none has), a plain pop takes from the rightmost non-empty stack, and a targeted pop takes from the stack at a given index. Pops that find nothing return -1.

## Idea

Two questions must be answered fast: "which is the leftmost stack with room?" and "which is the rightmost non-empty stack?".

- For the second, keep the list of stacks trimmed so that its last stack is never empty: after any pop, drop empty stacks from the right end. The rightmost non-empty stack is then simply the last one.
- For the first, keep a min-heap of indexes of stacks that have room. A targeted pop can open room anywhere in the middle, so a heap (not just a pointer) is needed. Rather than deleting entries when a stack fills up or is trimmed away, leave them and discard them lazily: when the heap's top is past the end of the list or points at a full stack, pop it and look again.

The invariant that makes this correct: every index inside the list whose stack is not full is in the heap at least once. A stack gets room only when it is created (pushed into the heap if the capacity is above 1) or when a pop is taken from a full stack (pushed then). Extra copies and stale entries are harmless because of the lazy check.

## Steps

1. `push(val)`: drop heap tops that are out of range or full. If an index remains, push onto that stack; otherwise append a new stack holding `val` and, if `capacity > 1`, add its index to the heap.
2. `popAtStack(i)`: return -1 if `i` is out of range or that stack is empty. If the stack is full, add `i` to the heap (it is about to have room). Pop the value, then remove empty stacks from the right end of the list.
3. `pop()`: return -1 if there are no stacks, else `popAtStack(last index)`.

## Complexity

- **Time:** O(log n) amortized per operation, where n is the number of heap entries; each entry is pushed once and discarded at most once, and each trimmed stack was created by a push.
- **Space:** O(number of values pushed) for the stacks and the heap.
