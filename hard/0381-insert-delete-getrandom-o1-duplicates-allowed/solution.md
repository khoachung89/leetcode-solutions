# 381. Insert Delete GetRandom O(1) - Duplicates allowed

**Difficulty:** Hard · **Tags:** Array, Hash Table, Math, Design, Randomized · [Problem on LeetCode](https://leetcode.com/problems/insert-delete-getrandom-o1-duplicates-allowed/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Like [380](https://leetcode.com/problems/insert-delete-getrandom-o1/), but the structure is a multiset: the same value may be inserted several times. `insert` reports whether the value was absent before, `remove` deletes one copy, and `getRandom` must return a value with probability proportional to how many copies it has. All in average O(1).

## Idea

Keep the same two pieces as in 380, an array of elements and a hash map, with one change: since a value can now sit in several array slots, the map stores a **set of indexes** per value.

- The array holds every copy as its own slot. Picking a uniform random slot automatically gives each value a probability of `count / total`, exactly what is asked; nothing else is needed for `getRandom`.
- `remove(val)` takes **any** index `i` from `val`'s set, moves the last element into slot `i`, and drops the last slot. The moved element's index set must be updated: add `i`, remove the old last index. A set (not a list) makes both updates O(1).

The subtle case is when the moved element is `val` itself, or when `i` already is the last slot. Doing the updates in the order "add `i` to the last element's set, then discard the last index" handles every case without special branches: if `i` is the last index, the add and the discard cancel out. Delete the map entry once a value's set becomes empty, so that `insert` can tell "absent" from "present" by the set's existence.

The tests check single `getRandom` calls with `{"$oneOf": [...]}` and use `$sample` cases with a weighted `$distribution` (for example values `1, 1, 2` must give `1` about twice as often as `2`), with a loose bound so a correct solution practically never fails. A generated sequence of 300 mixed operations checks the index bookkeeping.

## Steps

1. `insert(val)`: `isNew = val has no index set`; add `len(vals)` to `val`'s set; append `val`; return `isNew`.
2. `remove(val)`: if `val` has no index set return false. Pop any index `i` from it; let `lastI = len(vals) - 1`, `last = vals[lastI]`. Set `vals[i] = last`, add `i` to `last`'s set, discard `lastI` from it, pop the array. If `val`'s set is empty, delete it. Return true.
3. `getRandom()`: return `vals[random index]`.

## Complexity

- **Time:** O(1) average per operation.
- **Space:** O(n), one array slot and one set entry per stored copy.
