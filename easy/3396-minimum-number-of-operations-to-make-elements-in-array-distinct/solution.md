# 3396. Minimum Number of Operations to Make Elements in Array Distinct

**Difficulty:** Easy · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-operations-to-make-elements-in-array-distinct/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation chops the first three elements off the array (or all of them if fewer remain). Find how many operations are needed before the remaining elements are pairwise distinct.

## Idea

What remains is always a suffix. A suffix is distinct exactly when it starts after the last index `i` whose value appears again further right. Scan from the right with a set; the first value already in the set marks that `i`. Removing `nums[0..i]` (that is `i + 1` elements) takes `ceil((i + 1) / 3) = i // 3 + 1` operations. If no repeat is found, the answer is 0.

## Steps

1. Walk from the last index to the first, adding values to a set.
2. At the first value already in the set, return `i // 3 + 1`.
3. Otherwise return 0.

## Complexity

- **Time:** O(n).
- **Space:** O(n).
