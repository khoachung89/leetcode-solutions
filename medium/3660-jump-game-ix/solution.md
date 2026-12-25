# 3660. Jump Game IX

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/jump-game-ix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

From index `i` you may jump right to a smaller value or left to a larger value. For every start index, return the largest value you can reach with any number of jumps.

## Idea

Look at the cut between positions `i` and `i+1`. Some jump crosses it (in either direction) exactly when the largest value on the left, `preMax[i]`, is greater than the smallest value on the right, `sufMin[i+1]`: then that large left element can jump right to the small right element and back again. Within the prefix, every index can reach the prefix maximum (jump left to it or right down from it and back), so positions on both sides of a crossable cut share the same answer, while an uncrossable cut separates two independent blocks.

So the array splits into blocks at uncrossable cuts, and every index's answer is the maximum of its block. Scanning from the right: if cut `i | i+1` is crossable, `ans[i] = ans[i+1]`; otherwise `ans[i] = preMax[i]`.

## Steps

1. Compute prefix maxima `pre`.
2. `ans[n-1] = pre[n-1]`; keep the running suffix minimum `suf` of `nums[i+1..]`.
3. For `i` from `n-2` down to 0: `ans[i] = ans[i+1]` if `pre[i] > suf`, else `pre[i]`; then update `suf` with `nums[i]`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the prefix maxima and the answer.
