# 3962. Maximum Subarray Sum After at Most K Swaps

**Difficulty:** Hard · **Tags:** Array, Hash Table, Greedy, Binary Indexed Tree, Sorting, Heap (Priority Queue), Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/maximum-subarray-sum-after-at-most-k-swaps/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
With at most `k` swaps of any two elements, make some subarray's sum as large as possible and return that sum.

## Idea
Fix the subarray `[i, j]` that will be reported. Swaps inside it or completely outside it change nothing, so every useful swap trades one inside element for one outside element. The best plan swaps the `t` smallest inside values with the `t` largest outside values, where `t` is at most `k` and only counts pairs in which the outside value is at least the inside value (pairs are taken in sorted order, so the gains shrink and stop being positive at some point).

Trying every subarray is O(n^2) windows, so each window must be evaluated in O(log n).

- Give every element a distinct **rank** in sorted order (ties broken by index). A Fenwick tree over ranks stores which elements are inside the window (count and sum); everything else is outside, and outside counts or sums of a rank range are "all elements of that range minus the inside ones", using prefix sums over the sorted values.
- **How many swaps help?** The largest useful `t` is the maximum over a rank threshold `p` of `min(inside ranks < p, outside ranks >= p)`. The first quantity grows with `p`, the second shrinks, and comparing them reduces to `p <= n - L` (`L` is the window length) because inside plus outside below `p` is exactly `p`. So only `p0 = n - L` and `p0 + 1` matter: `t* = max(A(p0), B(p0 + 1))`, two Fenwick prefix queries.
- With `t = min(k, t*)`, the gain is (sum of the `t` largest outside) minus (sum of the `t` smallest inside), each found by one Fenwick descent.

## Steps
1. Sort indexes by value to get ranks and prefix sums `G` of the sorted values.
2. For each start `i`, clear the Fenwick tree; for each end `j`, insert `nums[j]` and update the window total.
3. If `k > 0` and the window is not the whole array, compute `t` as above and the gain with two descents.
4. Track the best `total + gain`.

## Complexity
- **Time:** O(n^2 log n).
- **Space:** O(n).
