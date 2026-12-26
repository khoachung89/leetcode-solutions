# 1011. Capacity To Ship Packages Within D Days

**Difficulty:** Medium · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Packages must be shipped in their given order; each day the ship takes a consecutive run of them whose total weight is at most its capacity. Find the smallest capacity that ships everything within the allowed number of days.

## Idea

If a capacity works, any larger capacity also works, so the answer is the boundary of a monotone yes/no predicate: binary search on the capacity. For a fixed capacity, the fewest days is found greedily: load packages onto the current day until the next one would overflow, then start a new day. The capacity is at least the heaviest package and at most the total weight.

## Steps

1. Set `lo = max(weights)` and `hi = sum(weights)`.
2. While `lo < hi`, take `mid`. Count the days needed with capacity `mid` by the greedy fill.
3. If those days are at most `days`, set `hi = mid`; otherwise `lo = mid + 1`.
4. Return `lo`.

The greedy fill is optimal for a fixed capacity: putting a package on the current day never leaves less room for the packages after it than starting a new day would.

## Complexity

- **Time:** O(n log S), where S is the total weight.
- **Space:** O(1).
