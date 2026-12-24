# 4055. Count Shadow Pairs II

**Difficulty:** Hard · **Tags:** Array, Binary Search, Divide and Conquer, Stack, Binary Indexed Tree, Segment Tree, Sorting, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/count-shadow-pairs-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Count index pairs `i < j` with `nums[i] < nums[j]` such that no index strictly between them holds a value strictly between `nums[i]` and `nums[j]`.

## Idea
Draw each element as a point `(index, value)`. A pair is valid exactly when the open rectangle spanned by the two points (lower-left and upper-right corners) contains no other point. These are the "direct dominance" pairs, and divide and conquer over the index axis counts them.

Split the indices at `mid`. Pairs inside each half are counted recursively. For a crossing pair, `i` on the left and `j` on the right, a blocking point can only be:
- on the left, after `i`, with value in `(nums[i], nums[j])`. Let `cap[i]` be the smallest value above `nums[i]` among left points after `i`. No such blocker means `nums[j] <= cap[i]`.
- on the right, before `j`, with value in `(nums[i], nums[j])`. Let `floor[j]` be the largest value below `nums[j]` among right points before `j`. No such blocker means `nums[i] >= floor[j]`.

So crossing pairs are those with `floor[j] <= nums[i] < nums[j] <= cap[i]`. `cap` and `floor` are successor / predecessor queries, answered while sweeping the half with a Fenwick tree over value ranks (prefix count, then "k-th stored rank" by binary descent). The pair count is an offline 2D count: sort right points by value descending, activate left points whose `cap` is at least that value, and count active left values in `[floor[j], nums[j])`.

## Steps
1. Compress values to ranks `0..m-1`; one Fenwick tree of size `m` is reused (every insertion is undone).
2. `solve(lo, hi)`: return 0 for fewer than 2 points; otherwise recurse on both halves.
3. Sweep the left half from right to left: `cap[i]` is the successor of `rank[i]` among inserted ranks (or `m`); insert `rank[i]`.
4. Sweep the right half from left to right: `floor[j]` is the predecessor of `rank[j]` among inserted ranks (or 0); insert `rank[j]`.
5. Sort left points by `cap` descending and right points by rank descending; for each right point activate left points with `cap >= rank[j]`, then add the number of active ranks in `[floor[j], rank[j])`.

## Complexity
- **Time:** O(n log^2 n): each level of the recursion does O(n log n) work.
- **Space:** O(n).
