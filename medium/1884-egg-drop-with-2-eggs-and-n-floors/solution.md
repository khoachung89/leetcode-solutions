# 1884. Egg Drop With 2 Eggs and N Floors

**Difficulty:** Medium · **Tags:** Math, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/egg-drop-with-2-eggs-and-n-floors/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

With two identical eggs and a building of `n` floors, there is an unknown highest floor from which an egg survives a drop. Return the smallest number of drops that is guaranteed to pin down that floor in the worst case.

## Idea

Turn the question around: **with `k` drops, how many floors can we handle?**

Once the first egg breaks, the second egg must test the remaining candidate floors one by one from the bottom. So if we have `k` drops left, the first egg may be dropped from at most floor `k`: if it breaks, floors `1..k-1` take at most `k - 1` more drops. If it survives, we have `k - 1` drops left and repeat the argument with a step of `k - 1` floors above, then `k - 2`, and so on. In total `k + (k - 1) + ... + 1 = k(k + 1) / 2` floors are covered, and no strategy can do better.

The answer is the smallest `k` with `k(k + 1) / 2 >= n`. (A DP `f(n) = min over x of 1 + max(x - 1, f(n - x))` gives the same values in O(n^2); the formula avoids it.)

## Steps

1. Start with `k = 0` and `covered = 0`.
2. While `covered < n`: `k += 1`, `covered += k`.
3. Return `k`.

## Complexity

- **Time:** O(sqrt(n)), since `covered` grows quadratically in `k`.
- **Space:** O(1).
