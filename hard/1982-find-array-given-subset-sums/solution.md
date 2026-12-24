# 1982. Find Array Given Subset Sums

**Difficulty:** Hard · **Tags:** Array, Hash Table, Sorting, Counting · [Problem on LeetCode](https://leetcode.com/problems/find-array-given-subset-sums/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An unknown array of `n` integers (possibly negative, possibly repeated) has `2^n` subset sums, counting the empty subset's `0`. You get all of them, shuffled. Rebuild any array whose subset sums are exactly that multiset.

## Idea

Peel off one element per round.

- **Which magnitude?** Sort the sums. The smallest sum adds up all the negative elements. The second smallest differs from it by the smallest absolute value among the elements: either drop the negative element closest to zero or add the smallest non-negative one. So `d = sums[1] - sums[0]` is `|x|` for some element `x`.
- **Split.** Every subset either uses `x` or not, so the sums split into pairs `(s, s + d)`. Walking the sorted sums with a counter of "expected partners" builds the split greedily: a sum that some earlier sum is waiting for goes to the larger half, otherwise it starts a new pair and goes to the smaller half.
- **Which sign?** If `x = d`, the smaller half is the subset sums of the other elements; if `x = -d`, the larger half is. The true half of the remaining elements must contain `0` (the empty subset). So if the smaller half contains `0`, take `x = d` and keep the smaller half; otherwise take `x = -d` and keep the larger half. When both contain `0`, either choice still describes a valid array, because the answer only has to reproduce the sums.

After `n` rounds the array is rebuilt.

## Steps

1. Sort `sums`.
2. Repeat `n` times:
   1. `d = sums[1] - sums[0]`.
   2. Walk the sums; with a map `pending`, put a sum in `with` if `pending[s] > 0` (and decrement it), otherwise put it in `without` and increment `pending[s + d]`.
   3. If `0` is in `without`, record `d` and continue with `without`; else record `-d` and continue with `with`.
3. Return the recorded elements.

## Complexity

- **Time:** O(2^n log 2^n) = O(n * 2^n) for the first sort; the rounds then cost `2^n + 2^(n-1) + ... = O(2^n)` in total and stay sorted.
- **Space:** O(2^n) for the halves and the map.

## Tests

Different arrays can share the same subset sums (for example `[1, 2, -3]` and `[-1, -2, 3]`), so the tests use the `subsetSumsArray` validator, which recomputes all `2^n` subset sums of the result and compares the multisets. Extra cases cover `n = 1` with a positive, a negative and a zero element, repeated values, all-negative arrays and a random array with `n = 13`.
