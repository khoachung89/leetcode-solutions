# 380. Insert Delete GetRandom O(1)

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math, Design, Randomized · [Problem on LeetCode](https://leetcode.com/problems/insert-delete-getrandom-o1/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a set of integers with three operations that all run in average O(1) time: add a value (report whether it was new), delete a value (report whether it was there), and return a uniformly random element.

## Idea

No single structure does all three:

- a **hash set** inserts and deletes in O(1), but cannot pick a random element without walking it;
- an **array** picks a random element in O(1) (`vals[random index]`), but deleting from the middle shifts everything after it, O(n).

Combine them: keep the values in an array, and a hash map `value -> index in the array`. The map answers "is it there, and where?" in O(1). The remaining problem is deleting from the middle of the array, and the trick is that **order does not matter in a set**: move the last element into the hole and pop the end. Only one map entry (the moved element's index) changes.

Edge case of the swap: if the deleted value is itself the last element, there is nothing to move; just pop (the code checks `i < len(vals)` after popping).

`getRandom` then picks a uniform random index of the array, and every element occupies exactly one slot, so each is equally likely.

The tests cannot expect a fixed random value: a single `getRandom` is checked with `{"$oneOf": [...]}` (any present value), and `$sample` cases call it tens of thousands of times and check that every present value comes up about equally often (a loose 7-standard-deviation bound, so a correct solution practically never fails). One long generated sequence of mixed operations checks the index bookkeeping.

## Steps

1. `insert(val)`: if `val` is in the map return false; else store `pos[val] = len(vals)`, append, return true.
2. `remove(val)`: if absent return false; take `i = pos.pop(val)`, pop the last element `last`; if `i` is still inside the array, put `last` at `i` and set `pos[last] = i`; return true.
3. `getRandom()`: return `vals[random index in 0..len-1]`.

## Complexity

- **Time:** O(1) average per operation (hash map operations are O(1) on average).
- **Space:** O(n) for the array and the map.
