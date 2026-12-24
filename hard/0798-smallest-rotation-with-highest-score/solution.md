# 798. Smallest Rotation with Highest Score

**Difficulty:** Hard · **Tags:** Array, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/smallest-rotation-with-highest-score/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rotating an array left by `k` moves `nums[k]` to the front. After the rotation, each entry whose value is at most its new index earns one point. Return the rotation `k` with the most points, the smallest such `k` on ties.

## Idea

Trying every `k` and rescoring costs O(n²). Flip the viewpoint: instead of asking "how many elements score for this `k`?", ask "for which `k` does this element score?".

After a left rotation by `k`, the element at old index `i` sits at `(i - k) mod n`. It scores when that index is at least `v = nums[i]`, i.e. the new index is one of `v, v+1, ..., n-1`. Going backwards, `k = (i - j) mod n` for those new indexes `j`, which is a contiguous cyclic range of rotations from `(i + 1) mod n` (new index `n - 1`) to `(i - v) mod n` (new index `v`): exactly `n - v` rotations. Add +1 over that range with a difference array (splitting it in two when it wraps past `n - 1`), take prefix sums to get every rotation's score, and pick the first maximum.

## Steps

1. `diff` of size `n + 1`, all zero.
2. For each `i` with value `v`: `lo = (i + 1) mod n`, `hi = (i - v) mod n`. If `lo <= hi`, add 1 on `[lo, hi]`; otherwise add 1 on `[lo, n-1]` and on `[0, hi]`. Adding 1 on `[a, b]` means `diff[a] += 1`, `diff[b+1] -= 1`.
3. Running sum over `k = 0 .. n-1` gives each score; keep the first `k` with the largest score.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the difference array.
