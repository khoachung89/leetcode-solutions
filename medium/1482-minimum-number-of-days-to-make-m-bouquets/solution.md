# 1482. Minimum Number of Days to Make m Bouquets

**Difficulty:** Medium · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each flower in a row blooms on a given day. A bouquet needs `k` flowers that are next to each other and already in bloom, and a flower can be used only once. Find the earliest day on which `m` bouquets can be made, or -1 if that never happens.

## Idea

Feasibility is monotone in the day: once `m` bouquets are possible on day `d`, they are still possible on any later day because no flower un-blooms. So binary search on the day. For a fixed day, a greedy left-to-right scan counts bouquets: extend a run of bloomed flowers and cut a bouquet whenever the run reaches `k`; an unbloomed flower resets the run. If the garden has fewer than `m * k` flowers the answer is -1 outright (beware that `m * k` can exceed 32 bits).

## Steps

1. If `m * k > n`, return -1.
2. Search days in `[min(bloomDay), max(bloomDay)]`.
3. For a candidate `mid`, count bouquets with the greedy scan; if the count is at least `m`, keep `mid` as a possible answer (`hi = mid`), else `lo = mid + 1`.
4. Return `lo`.

## Complexity

- **Time:** O(n log D), where D is the range of bloom days.
- **Space:** O(1).
