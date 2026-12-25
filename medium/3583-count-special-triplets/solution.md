# 3583. Count Special Triplets

**Difficulty:** Medium · **Tags:** Array, Hash Table, Counting · [Problem on LeetCode](https://leetcode.com/problems/count-special-triplets/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count index triples `i < j < k` where both outer values equal twice the middle value, modulo 1e9+7.

## Idea

Fix the middle element `x = nums[j]`. The number of triples with this middle is (how many `2x` lie to its left) times (how many `2x` lie to its right). Keep two frequency maps, one for the elements already passed and one for those still ahead, and update them as `j` moves.

## Steps

1. Fill `right` with the counts of all values; `left` starts empty.
2. For each `x` in order: decrement `right[x]` (it is now the middle), add `left[2x] * right[2x]` to the answer, then increment `left[x]`.
3. Return the answer modulo 1e9+7 (the products need 64-bit arithmetic).

## Complexity

- **Time:** O(n).
- **Space:** O(n).
