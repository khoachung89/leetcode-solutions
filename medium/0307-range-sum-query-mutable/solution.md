# 307. Range Sum Query - Mutable

**Difficulty:** Medium · **Tags:** Array, Divide and Conquer, Design, Binary Indexed Tree, Segment Tree, Sqrt Decomposition · [Problem on LeetCode](https://leetcode.com/problems/range-sum-query-mutable/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Like a range-sum class over an array, but now single elements can also be overwritten between queries, and both kinds of operation must stay fast.

## Idea

Plain prefix sums answer a query in O(1) but an update must rewrite O(n) prefixes; the raw array is the opposite. A Fenwick tree (binary indexed tree) sits in between: slot `i` (1-based) stores the sum of the `i & -i` elements ending at position `i`. A prefix sum hops down by removing the lowest set bit, and an update hops up by adding it, so each touches only O(log n) slots. A range sum is a difference of two prefix sums. Keeping a copy of the array lets `update` turn "set to `val`" into "add `val - old`".

## Steps

1. Copy `nums`; build `tree` of size `n + 1` in O(n): add each element to its slot, then add that slot into its parent `j + (j & -j)`.
2. `prefix(i)`: sum `tree[i]` while `i > 0`, then `i -= i & -i`.
3. `update(index, val)`: `delta = val - nums[index]`; store `val`; for `i = index + 1` while `i <= n`, add `delta` to `tree[i]` and `i += i & -i`.
4. `sumRange(left, right) = prefix(right + 1) - prefix(left)`.

## Complexity

- **Time:** O(n) build, O(log n) per update and per query.
- **Space:** O(n) for the tree and the copy of the array.
