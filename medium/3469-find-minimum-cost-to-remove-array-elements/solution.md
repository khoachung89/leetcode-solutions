# 3469. Find Minimum Cost to Remove Array Elements

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/find-minimum-cost-to-remove-array-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

While at least three elements remain, remove two of the first three at the cost of the larger one; when one or two remain, remove them all at the cost of the largest. Find the minimum total cost.

## Idea

After each step exactly one of the first three survives, and the untouched suffix always starts at an odd index. So the state is `(i, j)`: element `j` (some earlier index) was carried over, and `nums[i:]` is still untouched. The first three are then `nums[j]`, `nums[i]`, `nums[i+1]`, and there are three moves, each going to state `(i + 2, survivor)`:

- remove `nums[i]`, `nums[i+1]`: cost `max(nums[i], nums[i+1])`, keep `j`;
- remove `nums[j]`, `nums[i]`: keep `i + 1`;
- remove `nums[j]`, `nums[i+1]`: keep `i`.

Base cases: when `i == n` only `nums[j]` is left (cost `nums[j]`); when `i == n - 1` two are left (cost `max(nums[j], nums[i])`). The answer is state `(1, 0)`.

## Steps

1. Let `last` be `n` if `n` is odd, else `n - 1`; fill the base row for `i = last`.
2. For `i = last - 2, last - 4, ..., 1`, compute `cur[j]` for every `j < i` from the row of `i + 2` with the three moves.
3. Return the value for `j = 0` at `i = 1`.

## Complexity

- **Time:** O(n^2).
- **Space:** O(n), keeping only one row.
