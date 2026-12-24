# 4086. Minimum Interval Selection to Cover Target Intervals

**Difficulty:** Hard · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-interval-selection-to-cover-target-intervals/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Choose the fewest closed intervals from an available list so that every real point lying in some target interval is covered; return -1 if that is impossible.

## Idea
First merge the targets into disjoint blocks; two closed targets join only if they overlap or share an endpoint (between `[1,3]` and `[4,5]` the reals in `(3,4)` need no cover). Then sweep left to right with the classic "furthest reach" greedy. Keep `reach`, the point up to which everything required is covered. For the next block `[a, b]`:
- if `reach < a`, the next uncovered point is `a` itself: we need an interval with `start ≤ a` and `end ≥ a`;
- otherwise the uncovered part starts **just after** `reach`: we need `start ≤ reach` and `end > reach` (an interval starting exactly at `reach` is fine, one starting after it leaves a gap of real points).
Among the intervals whose start is at or before that point, take the one reaching furthest. Because the need point only moves right, one pointer over the intervals sorted by start suffices.

## Steps
1. Sort and merge the target intervals into blocks.
2. Sort the available intervals by start; `best` = largest end seen so far, `reach = -1`.
3. For each block, while `reach < b`: pick the need point (`a` or "after `reach`"), absorb every interval starting at or before it into `best`, fail if `best` does not cover the need point, else set `reach = best` and count one interval.
4. Return the count.

## Complexity
- **Time:** O((A + T) log(A + T)) for sorting, linear sweep after that.
- **Space:** O(A + T).
