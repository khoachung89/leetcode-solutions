# 2305. Fair Distribution of Cookies

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/fair-distribution-of-cookies/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Hand every bag of cookies (bags stay whole) to one of `k` children. The unfairness of a distribution is the largest total any single child gets. Return the smallest unfairness possible.

## Idea

There are at most 8 bags, so trying every assignment (`k^8`, at most 16.7 million) is already close to fine, and two cheap prunings make it tiny:

- **Bound:** keep the best answer found so far; never give a bag to a child if that child's total would reach `best`, since that branch cannot beat it.
- **Symmetry:** all children who still have nothing are interchangeable, so try giving the current bag to only the first empty child.

Sorting the bags in decreasing order makes the bound bite early, because the big decisions come first.

## Steps

1. Sort the bags in decreasing order; set `best` to the total of all bags and `load` to `k` zeros.
2. `place(i)`: if every bag is placed, update `best` with `max(load)`.
3. Otherwise, for each child `j`: if `load[j] + bags[i] < best`, add the bag, recurse on `i + 1`, then remove it. If `load[j]` is 0 (after undoing), stop the loop: the other empty children would repeat the same work.
4. Return `best`.

A bitmask DP over subsets (`dp[child][mask]`, O(k * 3^n)) also works; the backtracking is simpler and faster here.

## Complexity

- **Time:** O(k^n) in the worst case, with `n <= 8`; the pruning cuts it far below that in practice.
- **Space:** O(n + k) for the recursion and the loads.
