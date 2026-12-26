# 1670. Design Front Middle Back Queue

**Difficulty:** Medium · **Tags:** Array, Linked List, Design, Queue, Doubly-Linked List, Data Stream · [Problem on LeetCode](https://leetcode.com/problems/design-front-middle-back-queue/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a queue that can add and remove items at the front, at the back and in the middle. When the length is even there are two middle spots, and the one closer to the front is used. Removing from an empty queue gives `-1`.

## Idea

A single list makes the middle expensive. Cut the queue in two at the middle instead: `left` holds the first `floor(n/2)` items and `right` the other `ceil(n/2)`, each as a deque. Then every position we care about is at the end of one of the halves:

- the front is the front of `left` (or of `right` when `left` is empty, i.e. one item),
- the back is the back of `right`,
- an insert in the middle goes to index `floor(n/2)`: the front of `right` when the halves are equal, otherwise the back of `left`,
- the frontmost middle item to remove sits at index `(n-1)/2` rounded down: the back of `left` when the halves are equal, otherwise the front of `right`.

After a change at the outer ends, one move of a single item across the cut restores `len(right) - len(left)` to 0 or 1. The middle operations keep that balance by themselves.

## Steps

1. Keep two deques `left`, `right` with `len(right) - len(left)` in `{0, 1}`.
2. `balance()`: if `left` is longer, move its back to the front of `right`; if `right` is longer by 2, move its front to the back of `left`.
3. `pushFront`: add to the front of `left`, balance. `pushBack`: add to the back of `right`, balance.
4. `pushMiddle`: front of `right` if the halves are equal, else back of `left`.
5. `popFront`: `-1` if empty; take the front of `left` (or of `right` if `left` is empty), balance.
6. `popMiddle`: `-1` if empty; back of `left` if the halves are equal, else front of `right`.
7. `popBack`: `-1` if empty; take the back of `right`, balance.

## Complexity

- **Time:** O(1) per operation; at most one item crosses the cut.
- **Space:** O(n) for the n stored items.

JavaScript has no built-in deque, so the JS/TS versions use a small one backed by a `Map` with moving head and tail keys; C# uses `LinkedList<int>`.
