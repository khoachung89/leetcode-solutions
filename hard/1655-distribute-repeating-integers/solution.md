# 1655. Distribute Repeating Integers

**Difficulty:** Hard · **Tags:** Array, Hash Table, Dynamic Programming, Backtracking, Bit Manipulation, Counting, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/distribute-repeating-integers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
There are at most 50 distinct values in `nums`, and at most 10 customers, each wanting a given number of copies that must all be the same value. Decide whether every customer can be served at once.

## Idea
The actual values do not matter, only how many copies of each value exist. Customers are few (`m <= 10`), so a set of customers fits in a bitmask. Precompute `need[mask]`, the total demand of the customers in `mask`.

Then process the value counts one by one. `ok[mask]` says the customers in `mask` can be served by the counts processed so far. When a count `c` arrives, a mask becomes servable if some non-empty submask `sub` has `need[sub] <= c` (give all of `sub` that value) and the rest, `mask ^ sub`, was already servable.

Only the `m` largest counts can help, since each customer takes copies of one value and at most `m` values are ever used; using a larger count in place of a smaller one never hurts.

## Steps
1. Build `need[mask]` from the lowest set bit: `need[mask] = need[mask without low bit] + quantity[that bit]`.
2. Count the values, sort the counts descending and keep the first `m`.
3. Start with `ok[0] = true`. For each count `c`, compute a new table where `ok'[mask]` is true if `ok[mask]` was, or some submask `sub` of `mask` has `need[sub] <= c` and `ok[mask ^ sub]`.
4. Return `ok[full]`.

## Complexity
- **Time:** O(m * 3^m): enumerating all submasks of all masks costs `3^m`, done once per kept count.
- **Space:** O(2^m).
