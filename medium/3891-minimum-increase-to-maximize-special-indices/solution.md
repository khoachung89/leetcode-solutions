# 3891. Minimum Increase to Maximize Special Indices

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Greedy, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimum-increase-to-maximize-special-indices/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An inner index is special when its value is strictly larger than both neighbours. You may only increase values. First reach the largest possible number of special indices, and among the ways to do that, use the fewest total unit increases.

## Idea

Two special indices can never be adjacent, so at most `floor((n - 1) / 2)` of the inner indices `1..n-2` can be special, and that many is always reachable by raising values. Making index `i` special costs `max(0, max(nums[i-1], nums[i+1]) + 1 - nums[i])` if we raise only `nums[i]`; raising a neighbour never helps, because neighbours of chosen indices are never chosen themselves.

- **Odd `n`:** the inner indices are `1..n-2`, an odd count, and the only way to pick `(n-1)/2` non-adjacent ones is every odd index.
- **Even `n`:** we need `(n-2)/2` non-adjacent indices among `n-2` positions, so exactly one gap is wider than 2. The choice is "odd indices `1, 3, ..., 2t-1`, then even indices `2t+2, ..., n-2`" for some `t` from `0` to `(n-2)/2`. A running prefix of odd costs plus a suffix of even costs tries every `t` in one pass.

## Steps

1. Define `cost(i)` as above.
2. Odd `n`: return the sum of `cost(i)` over odd `i`.
3. Even `n`: start with the sum of all even-index costs (`t = 0`); for `t = 1..m` add `cost(2t-1)`, drop `cost(2t)`, and keep the minimum.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
