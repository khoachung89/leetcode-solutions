# 2172. Maximum AND Sum of Array

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Bit Manipulation, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/maximum-and-sum-of-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Put every number into one of `numSlots` numbered slots, at most two numbers per slot. Each placed number scores `number AND slotNumber`; maximise the total score.

## Idea

This is an assignment problem with tiny sizes (at most 9 slots, 18 numbers). Split every slot into two seats, giving at most 18 seats, and describe which seats are taken with a bitmask. If we always place the numbers in their given order, the number of taken seats tells us which number comes next: with `c` seats taken, we are placing `nums[c]`. So the state is just the mask, and

`dp[mask | seat j] = max(dp[mask | seat j], dp[mask] + (nums[c] AND (j / 2 + 1)))`

for every free seat `j`. The answer is the best `dp` over masks that hold exactly `n` seats. The two seats of one slot are interchangeable, which wastes some states, but `2^18 * 18` transitions are only about 4.7 million.

## Steps

1. Let `seats = 2 * numSlots`; make `dp` of size `2^seats` filled with -1 and set `dp[0] = 0`.
2. Visit masks in increasing order (a successor always has a larger mask). Skip unreachable ones.
3. Let `c` be the number of set bits. If `c == n`, update the answer; otherwise try every free seat `j` and relax `dp[mask | 1 << j]`.
4. Return the best value found.

## Complexity

- **Time:** O(2^(2k) * 2k) for `k = numSlots`.
- **Space:** O(2^(2k)) for the DP table.
