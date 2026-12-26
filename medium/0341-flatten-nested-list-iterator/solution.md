# 341. Flatten Nested List Iterator

**Difficulty:** Medium · **Tags:** Stack, Tree, Depth-First Search, Design, Queue, Iterator · [Problem on LeetCode](https://leetcode.com/problems/flatten-nested-list-iterator/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build an iterator over a list whose items are either integers or further lists of the same kind. Calling `hasNext()` / `next()` must produce all the integers in left-to-right order, as if the structure had been flattened.

## Idea

A nested list is a tree: integers are leaves, lists are inner nodes, and the required order is the order a depth-first walk meets the leaves. The easy way is to run that DFS in the constructor and store every integer in an array. That costs O(total size) time and memory up front, even if the caller only wants the first few values.

The lazier way keeps the DFS **paused**. The recursion stack of a DFS is a list of frames "I am in this list, at this position", so we keep those frames on an explicit stack:

- `hasNext()` does the walking: while the top frame is finished, pop it; if it points at a list, step past that item and push a frame for the inner list; stop as soon as the top frame points at an integer (answer `true`) or the stack is empty (answer `false`).
- `next()` calls `hasNext()` (so it also works if the caller skips it) and returns the integer under the top frame, moving that frame forward.

Calling `hasNext()` several times in a row is safe: once the top frame points at an integer it does nothing. Empty lists, even deeply nested ones such as `[[], [[]]]`, are skipped naturally, which is why `hasNext()` must look ahead instead of only checking "is the stack empty?".

The tests drive the iterator the way LeetCode does (call `hasNext()` / `next()` until `hasNext()` is false and compare the produced list); `NestedInteger` is provided by `tools/` in every language.

## Steps

1. Constructor: push the frame `(nestedList, 0)`.
2. `hasNext()`: loop while the stack is not empty:
   - top frame at the end of its list: pop it;
   - top item is an integer: return `true`;
   - top item is a list: advance the top frame by one and push `(that list, 0)`.
   Return `false` when the stack empties.
3. `next()`: call `hasNext()`, then return the integer at the top frame's index and advance the index.

## Complexity

- **Time:** O(1) amortized per call; over the whole iteration every item and every list is pushed and popped once, so O(N + L) in total for N integers and L lists.
- **Space:** O(D) for the stack, where D is the maximum nesting depth (the flatten-everything approach needs O(N)).
