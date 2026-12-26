# 2202. Maximize the Topmost Element After K Moves

**Difficulty:** Medium · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/maximize-the-topmost-element-after-k-moves/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array is a pile with `nums[0]` on top. A move either takes the top element off or puts back any element taken off earlier. After exactly `k` moves, what is the largest value that can be on top? Return -1 if the pile must be empty.

## Idea

Only two kinds of final top are possible:

- **An element we took off and put back.** We can take off up to `k - 1` elements and spend the last move putting the largest of them back. Any of `nums[0..k-2]` is reachable this way (extra moves can be burnt by removing and returning). `nums[k-1]` is not: removing it uses all `k` moves.
- **An element that was never touched.** Removing exactly `k` elements leaves `nums[k]` on top, if it exists.

The only trap is a single-element pile: every move toggles between "one element" and "empty", so an odd `k` leaves it empty. When `k = 0` the first range is empty and the second case gives `nums[0]` itself.

## Steps

1. If `n == 1` and `k` is odd, return -1.
2. `best = max(nums[0 .. min(k-1, n) - 1])` (or -1 if that range is empty).
3. If `k < n`, `best = max(best, nums[k])`.
4. Return `best`.

## Complexity

- **Time:** O(min(k, n)).
- **Space:** O(1).
