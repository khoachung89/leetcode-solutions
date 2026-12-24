# 3022. Minimize OR of Remaining Elements Using Operations

**Difficulty:** Hard · **Tags:** Array, Greedy, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/minimize-or-of-remaining-elements-using-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation replaces two neighbouring elements by their bitwise AND. Using at most `k` operations, make the OR of what remains as small as possible, and return that OR.

## Idea

After any sequence of operations, the remaining elements are the ANDs of consecutive **groups** that split the array, and the number of operations used is `n - (number of groups)`. So the question becomes: how few merges are needed so that every group's AND has certain bits equal to 0?

Decide the answer bit by bit from the highest. A high bit at 0 is worth more than all lower bits together, so we keep a set `zeroMask` of bits already forced to 0 and try to add the current bit:

- To test a mask, walk left to right, ANDing elements (restricted to the mask) into the current group. As soon as the running AND becomes 0 on the mask, close the group; every element that leaves the group unfinished costs one merge. Closing a group as early as possible is optimal, since a longer group never helps the groups after it.
- If the count is at most `k`, the bit can be 0 together with all earlier choices; otherwise it must be 1 in the answer.

A trailing unfinished group is merged into the previous finished one, which keeps the AND at 0, and its elements were already counted as merges.

## Steps

1. `zeroMask = 0`, `answer = 0`.
2. For `bit` from 29 down to 0: `trial = zeroMask | (1 << bit)`.
3. Count merges: `cur = trial`; for each `v`: `cur &= v & trial`; if `cur != 0` count one merge, else reset `cur = trial`.
4. If merges `<= k`, keep `zeroMask = trial`; else set `bit` in `answer`.
5. Return `answer`.

## Complexity

- **Time:** O(30 n).
- **Space:** O(1).
