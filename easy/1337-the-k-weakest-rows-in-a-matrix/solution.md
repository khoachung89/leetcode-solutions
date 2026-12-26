# 1337. The K Weakest Rows in a Matrix

**Difficulty:** Easy · **Tags:** Array, Binary Search, Sorting, Heap (Priority Queue), Matrix · [Problem on LeetCode](https://leetcode.com/problems/the-k-weakest-rows-in-a-matrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each row of a 0/1 matrix has all its 1s (soldiers) before its 0s. A row is weaker than another if it has fewer soldiers, or the same number and a smaller index. Return the indices of the `k` weakest rows, weakest first.

## Idea

Because the 1s are packed at the front, the soldier count of a row is the position of its first 0, which binary search finds in O(log n). Then the order is just "by count, then by index": sort the row indices with that key and take the first `k`. (A size-`k` max-heap would also work and saves a little when `k` is small.)

## Steps

1. For each row, binary search for the first 0; that index is the soldier count.
2. Sort the row indices by `(count, index)`.
3. Return the first `k`.

## Complexity

- **Time:** O(m log n + m log m) for `m` rows of length `n`.
- **Space:** O(m) for the counts and the index list.
