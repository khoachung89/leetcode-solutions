# 2817. Minimum Absolute Difference Between Elements With Constraint

**Difficulty:** Medium · **Tags:** Array, Binary Search, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/minimum-absolute-difference-between-elements-with-constraint/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the smallest absolute difference between two array values whose positions are at least `x` apart.

## Idea

Sweep the right index `j` from `x` to the end. Before handling `j`, add `nums[j - x]` to an ordered set; then the set holds exactly the values at indices `0..j-x`, all far enough from `j`. The best partner for `nums[j]` among them is its predecessor (largest value `<= nums[j]`) or its successor (smallest value `>`). Python, JavaScript and TypeScript have no built-in ordered set, so all four versions use the same one: compress values to ranks and keep a Fenwick tree of counts. A prefix count gives how many stored values are `<= nums[j]`, and a binary-lifting "k-th smallest" query turns that count into the predecessor and successor. With `x = 0` an element pairs with itself, so the answer is 0.

## Steps

1. If `x == 0`, return 0.
2. Sort the distinct values and give them ranks `1..m`.
3. For `j = x .. n-1`: add the rank of `nums[j - x]`; `below = prefix(rank(nums[j]))`.
4. If `below > 0`, the predecessor is the `below`-th smallest; if `below < size`, the successor is the `(below + 1)`-th; update the answer with both differences.
5. Return the answer (stop early at 0).

## Complexity

- **Time:** O(n log n) for sorting plus O(log n) per Fenwick operation.
- **Space:** O(n).
