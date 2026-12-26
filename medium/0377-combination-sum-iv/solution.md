# 377. Combination Sum IV

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/combination-sum-iv/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given distinct positive integers and a target, count the sequences (order matters, numbers may repeat) whose elements add up to the target. Despite the name, `1 + 2` and `2 + 1` count as two different sequences.

## Idea

Look at the **last** element of a sequence that sums to `t`. If it is `x`, what comes before it is any sequence summing to `t - x`. So

`ways[t] = sum of ways[t - x] over all x in nums with x <= t`, and `ways[0] = 1` (the empty sequence).

Putting the target loop on the outside and the numbers on the inside is what makes order count. Swapping the loops (numbers outside) would count each multiset once, which is the coin-change counting problem instead.

Overflow note: the answer is promised to fit in a 32-bit int, but counts for smaller sub-targets that do not feed into it much can still grow huge. Python's integers are unbounded. In C# we add with wrap-around and in JS/TS with `| 0`; all of these are exact modulo 2^32, so the final value, which is below 2^31, is exact.

## Steps

1. Create `ways` of length `target + 1`, with `ways[0] = 1`.
2. For `t` from 1 to `target`, for each `x` in `nums` with `x <= t`, add `ways[t - x]` to `ways[t]`.
3. Return `ways[target]`.

## Complexity

- **Time:** O(target · n).
- **Space:** O(target).
