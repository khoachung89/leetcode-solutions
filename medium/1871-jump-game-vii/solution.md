# 1871. Jump Game VII

**Difficulty:** Medium · **Tags:** String, Dynamic Programming, Sliding Window, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/jump-game-vii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Starting at index 0 of a binary string, you may jump forward by any distance between `minJump` and `maxJump`, but only onto a `0`. Decide whether the last index can be reached.

## Idea

Index `i` is reachable exactly when it holds `0` and at least one reachable index lies in the range `[i - maxJump, i - minJump]`. Checking that whole range for every `i` costs O(n * (maxJump - minJump)). But as `i` moves one step right, the range also slides one step right: one index enters (`i - minJump`) and one leaves (`i - maxJump - 1`). Keeping a running count of reachable indexes inside the range makes each step O(1).

## Steps

1. `reach[0] = true`, `window = 0`.
2. For `i = 1..n-1`: add 1 to `window` if `reach[i - minJump]` (when that index exists), subtract 1 if `reach[i - maxJump - 1]` (when it exists).
3. `reach[i] = s[i] == '0' and window > 0`.
4. Return `reach[n - 1]`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the reach array.
