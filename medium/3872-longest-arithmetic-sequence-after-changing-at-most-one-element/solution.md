# 3872. Longest Arithmetic Sequence After Changing At Most One Element

**Difficulty:** Medium · **Tags:** Array, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/longest-arithmetic-sequence-after-changing-at-most-one-element/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
You may overwrite at most one element of the array with any integer. Afterwards, take the longest contiguous piece whose consecutive differences are all equal. How long can that piece be?

## Idea
Precompute, for every index, the length of the longest arithmetic run **ending** there (`left[i]`) and **starting** there (`right[i]`). In the best piece, the changed element (if any) is in one of three places:

- **just outside a run:** change the element right after a run ending at `i`, or right before a run starting at `i`; it can always be set to continue the run, giving `left[i] + 1` or `right[i] + 1`;
- **inside, bridging two runs:** change `nums[i]` itself. Its two neighbours then fix the common difference: `d = (nums[i+1] - nums[i-1]) / 2`, which must be an integer. The left side extends further only if the difference just before `i - 1` is also `d` (then the whole run `left[i-1]` joins), the right side likewise with `right[i+1]`. Length `left + 1 + right`.

A run that already needs no change is covered by the first case (or is the whole array, so we cap at `n`).

## Steps
1. Build `left` and `right` in two passes (a run of two elements is always arithmetic).
2. `best = max(left[i] + 1, right[i] + 1)` where the extra element exists.
3. For each inner `i` with an even gap `nums[i+1] - nums[i-1]`, compute the bridged length as above.
4. Return `min(best, n)`.

## Complexity
- **Time:** O(n).
- **Space:** O(n).
