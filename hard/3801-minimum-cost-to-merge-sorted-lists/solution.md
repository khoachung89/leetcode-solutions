# 3801. Minimum Cost to Merge Sorted Lists

**Difficulty:** Hard · **Tags:** Array, Two Pointers, Binary Search, Dynamic Programming, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-merge-sorted-lists/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Up to 12 sorted lists are merged two at a time until one remains. Merging two lists costs the sum of their lengths plus the absolute difference of their medians (the left middle element for even lengths). Find the cheapest total.

## Idea

The key observation is that **the merged list of a group of original lists does not depend on the order of the merges**: it is always the sorted union of that group. So its length and its median are functions of the group alone, which we can write as a bitmask over at most 12 lists (4096 groups).

Any merge plan for a group ends with one last merge of two parts that split the group, and each part was itself built by an optimal plan. That gives the DP

`dp[mask] = size[mask] + min over splits (A, B) of mask of dp[A] + dp[B] + |median[A] - median[B]|`

with `dp[single list] = 0`. Enumerating all submasks of all masks costs 3¹² ≈ 531 000 steps. To consider each unordered split once, only submasks that contain the lowest list of `mask` are tried.

**Medians of all groups.** Building every union explicitly would be heavy. Instead, find the median of a group as the smallest value `v` (from the sorted list of all values) such that at least `rank` elements of the group are `<= v`, where `rank = (size - 1) / 2 + 1`. Counting elements `<= v` in each member list is a binary search, and the outer binary search runs over the sorted values.

## Steps

1. Sort all values together into `all`.
2. For every mask: `size[mask]` = size of mask without its lowest list + that list's length; binary search on `all` for the median, counting with `upper_bound` in each member list.
3. `dp[1 << i] = 0`. For masks in increasing order, try every submask `sub` containing the lowest set bit, `rest = mask ^ sub`, and keep the cheapest `dp[sub] + dp[rest] + |median[sub] - median[rest]|`; add `size[mask]`.
4. Return `dp[full]` as a 64-bit integer.

## Complexity

- **Time:** O(3ⁿ + 2ⁿ · n · log L · log L) with n ≤ 12 lists and L ≤ 2000 values in total.
- **Space:** O(2ⁿ + L).
