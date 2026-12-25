# 3259. Maximum Energy Boost From Two Drinks

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/maximum-energy-boost-from-two-drinks/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each hour you drink A or B and get that hour's boost from the matching array. Switching from one drink to the other costs one hour with no boost at all. Return the largest total boost over all hours (64-bit).

## Idea

Let `a[i]` be the best total over hours `0..i` when hour `i` is spent drinking A, and `b[i]` the same for B. Hour `i` on A either continues A from hour `i - 1`, or follows a switch: then hour `i - 1` was the empty hour and hour `i - 2` was on B. So

- `a[i] = max(a[i-1], b[i-2]) + A[i]`
- `b[i] = max(b[i-1], a[i-2]) + B[i]`

with values before the start equal to 0 (starting with either drink is free). Only the last two hours are needed, so four variables suffice.

## Steps

1. `a = b = a2 = b2 = 0` (`a2`, `b2` hold the values one hour back).
2. For each hour: `na = max(a, b2) + A[i]`, `nb = max(b, a2) + B[i]`, then shift: `a2, b2 = a, b` and `a, b = na, nb`.
3. Return `max(a, b)`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
