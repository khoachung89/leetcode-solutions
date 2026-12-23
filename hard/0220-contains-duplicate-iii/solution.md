# 220. Contains Duplicate III

**Difficulty:** Hard · **Tags:** Array, Sliding Window, Sorting, Bucket Sort, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/contains-duplicate-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether there are two different positions at most `indexDiff` apart whose values differ by at most `valueDiff`.

## Idea

The index condition is a sliding window: when we are at position `i`, only the previous `indexDiff` values matter. The value condition asks "is there a value in the window within `valueDiff` of `x`?". An ordered set answers that in O(log k), but buckets do it in O(1):

- Cut the number line into buckets of width `w = valueDiff + 1`, bucket id `floor(x / w)`.
- Two values in the same bucket always differ by at most `valueDiff`. So if `x`'s bucket is already occupied we are done, which also means each bucket holds at most one window value.
- A close value can also sit in a neighbouring bucket (`id - 1` or `id + 1`), so check those two values explicitly. Buckets further away are at least `w` apart from `x`.

After processing `x`, drop the value that just left the window.

## Steps

1. `w = valueDiff + 1`; an empty map `buckets` (bucket id → value).
2. For each index `i` with value `x`, `b = floor(x / w)`:
   - if `b` is in the map, return true;
   - if bucket `b - 1` or `b + 1` holds a value within `valueDiff` of `x`, return true;
   - store `buckets[b] = x`;
   - if `i >= indexDiff`, delete the bucket of `nums[i - indexDiff]`.
3. Return false.

Use floor division for negative values (C#'s `/` truncates toward zero, so it needs a helper) and 64-bit arithmetic where `valueDiff + 1` or a difference could overflow.

## Complexity

- **Time:** O(n), constant work per element.
- **Space:** O(min(n, indexDiff)) buckets.
