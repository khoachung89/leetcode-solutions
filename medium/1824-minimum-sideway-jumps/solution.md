# 1824. Minimum Sideway Jumps

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-sideway-jumps/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A frog runs along a road of three lanes from point 0 to point n, starting in the middle lane. Some points have a rock in one lane. The frog moves forward freely in its lane, or jumps to another lane at the same point if that spot has no rock. Return the fewest sideways jumps needed to reach point n.

## Idea
Keep, for every lane, the fewest jumps needed to stand in that lane at the current point. Moving to the next point: the lane with a rock becomes unreachable (infinite). Every other lane can either be reached by running straight (same value) or by a sideways jump at this point from the cheapest lane (minimum + 1). Since a jump costs the same whichever lane it comes from, one minimum over the three lanes is enough.

## Steps
1. `dp = [1, 0, 1]` for lanes 1, 2, 3 at point 0.
2. For each next point with rock lane `o`: set `dp[o] = INF` (if `o` is not 0).
3. Let `best = min(dp)`; for every lane other than `o`, `dp[lane] = min(dp[lane], best + 1)`.
4. Return `min(dp)` at the last point.

## Complexity
- **Time:** O(n), constant work per point.
- **Space:** O(1), three numbers.
