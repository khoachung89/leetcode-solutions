# 3480. Maximize Subarrays After Removing One Conflicting Pair

**Difficulty:** Hard · **Tags:** Array, Segment Tree, Enumeration, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximize-subarrays-after-removing-one-conflicting-pair/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The numbers `1..n` stand in a row, and some pairs of numbers conflict. After deleting exactly one conflicting pair from the list, count the subarrays that contain no remaining pair completely; return the largest count over all choices of the deleted pair.

## Idea

Fix the right end `r` of a subarray. A pair `(a, b)` with `a < b <= r` forbids every start `<= a`, so the valid starts are `top1 + 1 .. r`, where `top1` is the largest `a` over pairs with `b <= r`. That gives `r - top1` subarrays ending at `r`. Deleting a pair only matters at `r` if it is the pair that achieves `top1`; then the bound falls to the second largest `top2`, adding `top1 - top2` subarrays. So sweep `r`, keep the two largest left ends, add `r - top1` to the base count, and credit `top1 - top2` to the pair holding `top1`. The answer is the base count plus the largest credit. A duplicated pair gives `top2 == top1`, a credit of 0, as it should.

## Steps

1. Normalise each pair so `a < b` and bucket it by `b`.
2. Sweep `r = 1..n`, inserting the pairs of bucket `r` into the top-two tracker (value and pair index of the maximum, value of the runner-up).
3. Add `r - top1` to the base and `top1 - top2` to `gain[index of top1]`.
4. Return `base + max(gain)`.

## Complexity

- **Time:** O(n + p) for `p` pairs.
- **Space:** O(n + p).
