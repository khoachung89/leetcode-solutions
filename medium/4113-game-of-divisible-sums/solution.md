# 4113. Game of Divisible Sums

**Difficulty:** Medium · **Tags:** none listed · [Problem on LeetCode](https://leetcode.com/problems/game-of-divisible-sums/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Two players take one or two elements from the front of an array. If the sum just taken is a multiple of 3 the turn passes to the opponent, otherwise the same player moves again. Both play optimally to maximise their own total; return the first player's total minus the second's.

## Idea
The sum of all elements is fixed, so maximising your own total is the same as maximising (your total - opponent's total): the game is zero-sum. The state is only "which suffix is left"; who is to move does not need to be stored if we always measure from the point of view of the player to move.

Let `dp[i]` be the best (mover's total - other's total) when `nums[i..]` remains. Taking a block with sum `s`, followed by state `j`:

- if `s % 3 == 0` the opponent moves next, so the result is `s - dp[j]`;
- otherwise the same player moves again, so the result is `s + dp[j]`.

`dp[i]` is the better of the one-element and two-element moves, `dp[n] = 0`, and the answer is `dp[0]`. Only `dp[i+1]` and `dp[i+2]` are needed, so two variables suffice.

## Steps
1. Sweep `i` from `n - 1` down to 0 keeping `d1 = dp[i+1]`, `d2 = dp[i+2]`.
2. One element: `s = nums[i]`, value `s - d1` or `s + d1` by divisibility.
3. Two elements (if `i + 1 < n`): `s = nums[i] + nums[i+1]`, value `s - d2` or `s + d2`.
4. Shift the window and return `dp[0]`.

## Complexity
- **Time:** O(n).
- **Space:** O(1).

Values reach about 10^14, so use 64-bit integers.
