# 3410. Maximize Subarray Sum After Removing All Occurrences of One Element

**Difficulty:** Hard · **Tags:** Array, Hash Table, Divide and Conquer, Dynamic Programming, Segment Tree, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximize-subarray-sum-after-removing-all-occurrences-of-one-element/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You may (at most once) pick a value and delete every copy of it, as long as the array does not become empty. Return the largest possible maximum subarray sum afterwards.

## Idea

**Deleting a value is the same as setting it to 0** for subarray sums: a subarray of the shortened array corresponds to a subarray of the original with those cells counted as 0, and vice versa. The only mismatch is a stretch made only of deleted cells, which would be an "empty" subarray with sum 0. That is harmless once we know the true answer is at least 0, which holds whenever some element is non-negative (it survives the deletion of a negative value).

Two easy cases:
- If every element is negative, deleting never helps: the answer is the largest element.
- Deleting a non-negative value never raises any subarray sum, so only negative values are worth trying.

So we need "max subarray sum after zeroing all copies of `x`" for each distinct negative `x`. A **segment tree** where each node stores `(total, best prefix, best suffix, best subarray)` merges two halves in O(1):
- `total = L.total + R.total`
- `prefix = max(L.prefix, L.total + R.prefix)`
- `suffix = max(R.suffix, R.total + L.suffix)`
- `best = max(L.best, R.best, L.suffix + R.prefix)`

For each `x`, set its positions to 0, read the root, and set them back. Each position is updated twice overall, so the total work is O(n log n).

## Steps

1. If `max(nums) < 0`, return it.
2. Build the segment tree (prefix, suffix and best may be empty, so leaves store `max(v, 0)`); start with the root's `best`.
3. Group the indexes of each negative value.
4. For each group: zero its leaves, update the answer with the root's `best`, restore the leaves.

## Complexity

- **Time:** O(n log n).
- **Space:** O(n) for the tree and the groups.

Sums reach about 10^11, so C# uses `long`.
