# 3943. Number of Pairs After Increment

**Difficulty:** Hard · **Tags:** Array, Hash Table, Divide and Conquer, Counting · [Problem on LeetCode](https://leetcode.com/problems/number-of-pairs-after-increment/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
`nums1` is tiny (at most 5 numbers), `nums2` is long. Process two kinds of queries in order: add a value to every element of a range of `nums2`, or count the index pairs `(j, k)` with `nums1[j] + nums2[k]` equal to a given total. Return the answers of the counting queries.

## Idea
Because `nums1` has at most 5 values, a counting query is just "how many elements of `nums2` equal `tot - a`", asked for at most 5 values `a` (weighted by how often `a` occurs in `nums1`). So we need a structure over `nums2` that supports **range add** and **count of a given value**. A segment tree does not combine "count of value x" well under range adds, but **sqrt decomposition** does:

- Split `nums2` into blocks of about `sqrt(n)` elements. Each block keeps a lazy amount `lazy[b]` added to all its elements, and a hash map of its stored values (true value = stored + lazy).
- **Range add:** blocks fully inside the range only get `lazy[b] += val` (O(1) each); the at most two partial blocks are updated element by element, moving each element from its old key to its new key in the block's map.
- **Count value v:** in block `b` look up `v - lazy[b]` in its map (O(1) each).

Values only grow and can pass 2^31 after many updates, so C# stores them as `long`.

## Steps
1. Build blocks of size `max(1, floor(sqrt(n)))`, each with its count map and `lazy = 0`. Group `nums1` into (value, multiplicity).
2. Type 1 `[1, x, y, val]`: update partial blocks element by element and add `val` to `lazy` of the whole blocks in between.
3. Type 2 `[2, tot]`: sum over blocks and over the distinct `a` of `w(a) · count_b(tot - a - lazy[b])`; append it to the answer.

## Complexity
- **Time:** O(n + q·(sqrt(n) + d·sqrt(n))) with `d <= 5` distinct values in `nums1`, i.e. O(q·sqrt(n)).
- **Space:** O(n) for the block maps.
