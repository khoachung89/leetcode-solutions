# 3048. Earliest Second to Mark Indices I

**Difficulty:** Medium · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/earliest-second-to-mark-indices-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each second you may lower any value by one, or mark the index named for that second if its value is already zero, or do nothing. Find the first second by which every index can be marked, or -1.

## Idea

If all indices can be marked within `t` seconds, they can within any larger `t`, so we binary search the answer. To test a given `t`, it is best to mark each index at its **last** occurrence in the first `t` seconds: that leaves the most earlier seconds to decrement it. Then walk forward: every second that is not one of those marking moments is a free second that can pay for one decrement. At the marking moment of index `i`, we need at least `nums[i]` free seconds banked so far; spend them. If some index never appears, the check fails.

## Steps

1. Binary search `t` between `n` and `m`.
2. For a candidate `t`, find the last occurrence of each index among the first `t` seconds; fail if one is missing.
3. Scan seconds in order with a counter of free seconds: a marking second needs and spends `nums[i]` free seconds, any other second adds one.
4. Return the smallest `t` that passes, or -1.

## Complexity

- **Time:** O(m log m): each check is O(m + n)
- **Space:** O(n)
