# 1477. Find Two Non-overlapping Sub-arrays Each With Target Sum

**Difficulty:** Medium · **Tags:** Array, Hash Table, Binary Search, Dynamic Programming, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/find-two-non-overlapping-sub-arrays-each-with-target-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick two contiguous pieces of a positive-integer array that do not share any index and that each sum to the target. Return the smallest possible total of their lengths, or -1 if two such pieces cannot be found.

## Idea

Because every value is positive, the windows with sum `target` can be found with a sliding window: for each right end there is at most one left end that works. Any valid pair has one window strictly before the other, so when we find a window `[left, right]` we only need the shortest valid window that ends before `left`. Keep a prefix array `best[i]` = shortest valid window ending at or before `i`; then the pair cost is `(right - left + 1) + best[left - 1]`.

## Steps

1. Slide `right` over the array, adding `arr[right]` to `total`; while `total > target`, drop `arr[left]` and move `left` right.
2. If `total == target`, the window has length `cur = right - left + 1`. If `left > 0` and `best[left - 1]` is finite, update the answer with `cur + best[left - 1]`.
3. Set `best[right] = min(best[right - 1], cur)` (with `cur` infinite when no window ends here).
4. Return the answer, or -1 if it stayed infinite.

## Complexity

- **Time:** O(n), each pointer moves forward at most n times.
- **Space:** O(n) for `best`.
