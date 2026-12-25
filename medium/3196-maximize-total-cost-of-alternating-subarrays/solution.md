# 3196. Maximize Total Cost of Alternating Subarrays

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/maximize-total-cost-of-alternating-subarrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The cost of a subarray is its elements summed with alternating signs, starting with `+` at its first element. Cut the array into consecutive pieces (one piece is allowed) so that the total cost of the pieces is as large as possible.

## Idea

Instead of thinking about cuts, think about the sign each element ends up with. The first element of a piece gets `+`, and inside a piece signs alternate. So an element can be `+` after anything (start a new piece, or continue after a `-`), but it can be `-` only right after a `+` element of the same piece. Two `-` signs in a row are impossible; any other sign pattern starting with `+` is achievable. That gives two states:

- `plus[i] = max(plus[i-1], minus[i-1]) + nums[i]`
- `minus[i] = plus[i-1] - nums[i]`

with `plus[0] = nums[0]` and `minus[0]` impossible.

## Steps

1. `plus = nums[0]`, `minus = -infinity`.
2. For each later `x`: new `plus = max(plus, minus) + x`, new `minus = old plus - x`.
3. Return `max(plus, minus)` (64-bit).

## Complexity

- **Time:** O(n).
- **Space:** O(1).
