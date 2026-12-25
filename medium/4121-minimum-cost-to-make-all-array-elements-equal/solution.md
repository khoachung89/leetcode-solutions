# 4121. Minimum Cost to Make All Array Elements Equal

**Difficulty:** Medium · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-make-all-array-elements-equal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
An operation picks an interior index `i` (never the first or last) and copies `nums[i]` onto everything before it (paying `i * nums[i]`) or onto everything after it (paying `(n - 1 - i) * nums[i]`). Find the cheapest way to make the whole array equal.

## Idea
Every operation pays the copied value once per element it overwrites. Fix the final value `v`. Each element that does not end up untouched must be overwritten last by an operation that copies `v`, so it costs at least `v`. The elements never touched by any operation form one contiguous block (everything after the furthest prefix operation and before the earliest suffix operation), and they keep their original value, so that block is a run of `v`s. Hence the cost is at least `v * (n - length of that run)`.

That bound is reachable: take a maximal run `[l, r]` of equal values `v`, do one prefix operation at `l` (if `l > 0`) and one suffix operation at `r` (if `r < n - 1`). Both indexes must be interior, which fails only for a run that is a single element at the very start or the very end. Since `n >= 3`, some interior run always exists.

So the answer is the minimum of `v * (n - length)` over all maximal runs except a lone first or lone last element.

## Steps
1. Walk the array run by run.
2. Skip a run of length 1 that sits at index 0 or index `n - 1`.
3. For every other run with value `v` and length `len`, consider `v * (n - len)`.
4. Return the minimum (0 when the whole array is one run).

## Complexity
- **Time:** O(n).
- **Space:** O(1).
