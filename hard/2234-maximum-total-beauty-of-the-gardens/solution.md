# 2234. Maximum Total Beauty of the Gardens

**Difficulty:** Hard · **Tags:** Array, Two Pointers, Binary Search, Greedy, Sorting, Enumeration, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximum-total-beauty-of-the-gardens/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each garden holds some flowers, and we can plant up to `newFlowers` more, spread however we like. A garden with at least `target` flowers is complete. The score is `full` times the number of complete gardens plus `partial` times the smallest flower count among the incomplete gardens (0 if none is incomplete). Maximize the score.

## Idea

Flowers above `target` are wasted, so cap every count at `target` and sort.

Two observations shape the search:

1. If we decide to complete `c` gardens, it is cheapest to complete the `c` gardens that already have the most flowers, i.e. a suffix of the sorted array. So the only real choice is the split point `i`: gardens `a[i..n-1]` become complete and `a[0..i-1]` stay incomplete.
2. For a fixed split, every remaining flower should go to the incomplete prefix to raise its minimum. Raising the minimum as high as possible is a "water filling" problem: find the largest `j` such that the `j` smallest values can be lifted to `a[j-1]` (cost `a[j-1] * j - prefix[j]`), then the reachable minimum is `(prefix[j] + rem) div j`. It must stay below `target`, otherwise the garden would count as complete, so cap it at `target - 1`.

Enumerate `i` from "complete only what is already complete" downward; each step pays `target - a[i-1]` more. Once the budget goes negative, smaller `i` only costs more, so stop. The case `i = 0` (everything complete) scores `n * full` with no partial term.

## Steps

1. Cap each count at `target`, sort, build prefix sums. If the smallest is already `target`, return `n * full`.
2. Set `i` to the number of incomplete gardens and `rem = newFlowers`.
3. While `rem >= 0`:
   - If `i == 0`, consider `n * full` and stop.
   - Binary search the largest `j` in `1..i` with `a[j-1] * j - prefix[j] <= rem`.
   - `minVal = min((prefix[j] + rem) div j, target - 1)`; consider `(n - i) * full + minVal * partial`.
   - `rem -= target - a[i-1]`, `i -= 1`.
4. Return the best score.

Values reach about 10^10, so use 64-bit integers (JavaScript numbers are exact up to 2^53).

## Complexity

- **Time:** O(n log n): sorting, plus a binary search for each split.
- **Space:** O(n) for the sorted copy and prefix sums.
