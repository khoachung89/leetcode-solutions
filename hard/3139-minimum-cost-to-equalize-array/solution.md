# 3139. Minimum Cost to Equalize Array

**Difficulty:** Hard · **Tags:** Array, Greedy, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-equalize-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every move raises values of the array: one element by 1 for `cost1`, or two different elements by 1 each for `cost2`. Make all elements equal at the lowest total cost, returned modulo `10^9 + 7`.

## Idea

Fix the final value `T` (at least the maximum). Each element `i` then needs `T - nums[i]` unit raises, `need` of them in total. A paired move uses two raises on **different** elements, so the only obstacle to pairing everything is the element with the largest deficit, the minimum, which needs `gap = T - min`.

- If `2 * cost1 <= cost2`, pairing never pays: the answer is `need * cost1` at `T = max`.
- If `gap <= need - gap`, the raises can be paired up almost completely: `need / 2` pairs plus one single when `need` is odd.
- Otherwise the minimum's raises outnumber everyone else's. Pair each of the other `need - gap` raises with one of the minimum's, and do the leftover `gap - (need - gap)` raises singly.

Raising `T` by one adds `n - 1` raises to the "others" but only one to the minimum, so a higher target can beat `T = max` by unlocking more pairs. Once `T` reaches about `2 * max` the deficits are balanced and going higher only adds cost, so trying every `T` in `[max, 2 * max]` is enough. With `n <= 2` pairs never shrink a difference, so the single-move answer at `T = max` is used directly.

## Steps

1. Compute `min`, `max`, the sum, and `base = n * max - sum`.
2. If `2 * cost1 <= cost2` or `n <= 2`, return `base * cost1 mod 1e9+7`.
3. For each `T` from `max` to `2 * max`: `need = base + n * (T - max)`, `gap = T - min`, cost by the two cases above; keep the minimum.
4. Return the minimum modulo `10^9 + 7` (compare exact costs first, take the modulo only at the end).

## Complexity

- **Time:** O(n + max(nums)), one pass for the statistics and one O(1) evaluation per target.
- **Space:** O(1).

Costs reach about `2 * 10^17`, which fits a 64-bit integer; the JavaScript and TypeScript versions use `BigInt` for them.
