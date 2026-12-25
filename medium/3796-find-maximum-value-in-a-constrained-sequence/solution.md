# 3796. Find Maximum Value in a Constrained Sequence

**Difficulty:** Medium · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/find-maximum-value-in-a-constrained-sequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Build a sequence of `n` non-negative integers that starts at 0, where neighbours `i` and `i + 1` differ by at most `diff[i]` and some positions have an upper limit. Make the largest element as large as possible and return it.

## Idea
Think in terms of **upper bounds**. Start with `cap[0] = 0`, `cap[idx] = maxVal` for restricted positions and infinity elsewhere. Any valid sequence obeys `a[i + 1] <= a[i] + diff[i]` and `a[i] <= a[i + 1] + diff[i]`, so a bound on one position implies a bound on its neighbours:
- a forward pass applies `cap[i + 1] = min(cap[i + 1], cap[i] + diff[i])`,
- a backward pass applies `cap[i] = min(cap[i], cap[i + 1] + diff[i])`.

After both passes every bound has travelled to every position (a bound coming from the right is fully carried by the backward pass, and the forward pass never breaks what the backward pass relies on), so neighbouring caps differ by at most `diff[i]`. That means the caps **themselves** form a valid sequence (non-negative, starting at 0, within every limit), and no valid sequence can exceed them anywhere. So the answer is simply the largest cap. The same two-pass trick solves LeetCode 1840, Maximum Building Height.

## Steps
1. Initialise `cap` with 0 at index 0, the smallest limit at restricted positions and infinity elsewhere.
2. Forward pass: `cap[i + 1] = min(cap[i + 1], cap[i] + diff[i])`.
3. Backward pass: `cap[i] = min(cap[i], cap[i + 1] + diff[i])`.
4. Return `max(cap)`.

## Complexity
- **Time:** O(n + r) for `r` restrictions.
- **Space:** O(n) for the caps.
