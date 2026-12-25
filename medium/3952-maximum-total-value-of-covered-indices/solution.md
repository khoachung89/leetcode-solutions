# 3952. Maximum Total Value of Covered Indices

**Difficulty:** Medium · **Tags:** Array, String, Dynamic Programming, Greedy · [Problem on LeetCode](https://leetcode.com/problems/maximum-total-value-of-covered-indices/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Some positions of an array hold a token. Every token may be shifted one step to the left at most once (never past index 0). Afterwards, add up the array values at the positions that hold at least one token, and make that total as large as possible.

## Idea
Split the tokens into maximal runs of consecutive `'1'`s. A run occupying positions `i..j` can only reach positions `i-1..j`, and two runs are separated by at least one empty position, so the runs never compete for the same index and can be solved independently.

Inside one run there are `j - i + 1` tokens and `j - i + 2` candidate positions (when `i > 0`). Two tokens landing on the same index wastes one of them, so in the best answer the tokens cover all candidate positions but one. Every choice of the missing position `p` is achievable: tokens left of `p` step left, tokens right of `p` stay. So the run contributes the sum of `nums[i-1..j]` minus its minimum. A run that starts at index 0 cannot move at all and simply contributes `nums[0..j]`.

## Steps
1. Scan `s` and find each maximal run `i..j` of `'1'`s.
2. If `i == 0`, add `nums[0] + ... + nums[j]`.
3. Otherwise add the sum of `nums[i-1..j]` minus the minimum of that window.
4. Return the total (it can exceed 32 bits).

## Complexity
- **Time:** O(n), each index belongs to at most one window.
- **Space:** O(1) besides the input.
