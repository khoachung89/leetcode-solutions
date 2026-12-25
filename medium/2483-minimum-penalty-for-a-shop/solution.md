# 2483. Minimum Penalty for a Shop

**Difficulty:** Medium · **Tags:** String, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimum-penalty-for-a-shop/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A string marks, hour by hour, whether customers came (`Y`) or not (`N`). Closing at hour `j` costs one point for every open hour with no customers and one point for every closed hour with customers. Return the earliest closing hour with the smallest cost.

## Idea
Compare each closing hour with closing at hour 0. Pushing the closing time one hour later, past hour `i`, changes the cost by `-1` if hour `i` had customers (they are now served) and `+1` if it did not (an idle open hour). So the saving of closing at `j` instead of 0 is a running sum of `+1` for each `Y` and `-1` for each `N` over the first `j` hours. The best hour is where this running sum is largest, taking the first maximum.

## Steps
1. Set `gain = 0`, `best = 0`, `bestHour = 0` (closing at hour 0).
2. For each hour `i`, add `+1` for `Y` or `-1` for `N` to `gain`.
3. If `gain > best` (strictly, so ties keep the earlier hour), set `best = gain` and `bestHour = i + 1`.
4. Return `bestHour`.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
