# 3091. Apply Operations to Make Sum of Array Greater Than or Equal to k

**Difficulty:** Medium · **Tags:** Math, Greedy, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/apply-operations-to-make-sum-of-array-greater-than-or-equal-to-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array starts as `[1]`. One operation either adds 1 to an element or appends a copy of an element. Find the fewest operations that make the array's sum reach at least `k`.

## Idea

Order does not matter much: it is never worse to do all the increments first and all the copies afterwards, because a copy made of a bigger element is worth more. So pick the value `a` that the single element grows to (`a - 1` increments), then copy it until there are `ceil(k / a)` copies (`ceil(k / a) - 1` copy operations). The answer is

`min over a of (a - 1) + ceil(k / a) - 1`.

Enumerate `a` from 1 upward. Once `a - 1` alone exceeds the best total found, larger `a` cannot win, so the loop stops after roughly `2·sqrt(k)` steps.

## Steps

1. Start with `best = k - 1` (only increments).
2. For `a = 1, 2, ...`: compute `(a - 1) + ceil(k / a) - 1` and keep the minimum.
3. Stop when `a - 1 > best`.

## Complexity

- **Time:** O(sqrt(k)).
- **Space:** O(1).
