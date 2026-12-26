# 1656. Design an Ordered Stream

**Difficulty:** Easy · **Tags:** Array, Hash Table, Design, Data Stream · [Problem on LeetCode](https://leetcode.com/problems/design-an-ordered-stream/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a class that receives `n` (id, value) pairs in arbitrary order, each id from 1 to n used once. After every insertion it must hand back the longest run of values that can now be released in id order, starting from the first id not yet released.

## Idea

Keep the values in an array indexed by id and a pointer to the first id that has not been released. After storing a value, the only thing that can change is whether the slot under the pointer is now filled. If it is, release values and advance the pointer until it reaches an empty slot (or the end). Every slot is released exactly once, so the work spread over all calls is linear.

## Steps

1. Allocate `slots` of size `n + 1` (1-based) and set `ptr = 1`.
2. `insert(id, value)`: store `slots[id] = value`.
3. While `ptr <= n` and `slots[ptr]` is filled, append it to the result and increment `ptr`.
4. Return the collected chunk (empty if the slot under `ptr` is still empty).

## Complexity

- **Time:** O(1) amortized per insert, O(n) over all calls, since the pointer only moves forward.
- **Space:** O(n) for the slots.
