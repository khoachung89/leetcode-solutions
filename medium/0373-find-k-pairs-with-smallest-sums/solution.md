# 373. Find K Pairs with Smallest Sums

**Difficulty:** Medium · **Tags:** Array, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/find-k-pairs-with-smallest-sums/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given two arrays sorted in ascending order, list `k` pairs (one value from each array) whose sums are the smallest among all pairs. When several pairs tie on sum, any of them may be chosen.

## Idea

Picture a grid where cell `(i, j)` holds `nums1[i] + nums2[j]`. Because `nums2` is sorted, each row is already sorted left to right. So the task is "take the first `k` items of the merge of several sorted lists", which is the classic k-way merge: keep a min-heap with the next unused cell of each row, pop the smallest, and push the cell to its right.

Only the first `min(k, len(nums1))` rows can ever contribute, since row `i` starts no lower than rows `0..i-1`, so we seed the heap with just those rows. Generating all `m · n` pairs and sorting would be far too slow for arrays of 10^5 elements.

## Steps

1. Push `(nums1[i] + nums2[0], i, 0)` for `i < min(k, len(nums1))`.
2. While fewer than `k` pairs are collected and the heap is not empty, pop the smallest `(sum, i, j)` and record `[nums1[i], nums2[j]]`.
3. If `j + 1 < len(nums2)`, push `(nums1[i] + nums2[j + 1], i, j + 1)`.
4. Return the collected pairs.

Sums can reach about 2·10^9, so C# uses a `long` priority.

## Complexity

- **Time:** O(k log min(k, m)): seeding plus `k` pops and pushes on a heap of at most `min(k, m)` entries.
- **Space:** O(min(k, m)) for the heap, plus the output.
