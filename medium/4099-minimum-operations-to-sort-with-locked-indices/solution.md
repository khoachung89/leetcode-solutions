# 4099. Minimum Operations to Sort With Locked Indices

**Difficulty:** Medium · **Tags:** Array, Divide and Conquer, Greedy, Binary Indexed Tree, Segment Tree, Sorting, Merge Sort · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-sort-with-locked-indices/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Sort a permutation using adjacent swaps between two unlocked indices plus at most `k` unlock operations, minimising the total number of operations, or return -1.

## Idea
A still-locked index never moves its value and no value can cross it. So it may stay locked only if it already holds `i + 1` and the prefix before it holds exactly `1..i` (equivalently, the prefix maximum at `i` is `i + 1`). Any locked index failing this must be unlocked, and those that pass can all stay locked together. Once only the forced indices are unlocked, every block between locked indices holds exactly its own values, so no inversion crosses a block boundary and the swaps needed are exactly the inversions of the whole permutation, which adjacent swaps can always achieve. Unlocking more indices never lowers the swap count, so the answer is `inversions + forced` when `forced <= k`.

## Steps
1. Scan with a running prefix maximum and count locked indices that do not satisfy `nums[i] == i + 1 == prefixMax`.
2. If that count exceeds `k`, return -1.
3. Count inversions with a Fenwick tree (right to left, counting smaller values already seen).
4. Return inversions plus the forced unlocks.

## Complexity
- **Time:** O(n log n).
- **Space:** O(n).
