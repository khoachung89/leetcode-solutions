# 3878. Count Good Subarrays

**Difficulty:** Hard · **Tags:** Array, Stack, Bit Manipulation, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/count-good-subarrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A subarray is good when the bitwise OR of its elements equals one of its own elements. Count the good subarrays.

## Idea
The OR equals an element `e` of the subarray exactly when every other element is a **submask** of `e` (has no bit that `e` lacks). So count by **contribution**: give each good subarray to one owner and count, for every index `i`, the subarrays it owns.

To count each subarray once when several equal elements could own it, the owner is the **leftmost** such element. Then the subarrays owned by `i` are those `[a, b]` with `L < a <= i <= b < R`, where
- `R` is the nearest index to the right whose value has a bit that `nums[i]` lacks;
- `L` is the nearest index to the left whose value has a bit that `nums[i]` lacks, **or** holds the same value as `nums[i]` (that copy would be the leftmost owner instead).

Index `i` contributes `(i - L) * (R - i)`.

Finding the blockers quickly: keep, for each of the 31 bits, the latest index (scanning left to right) or the earliest index (scanning right to left) whose value has that bit. The blocker for `i` is the closest such index over the bits **not** in `nums[i]`. A hash map gives the previous copy of the same value.

## Steps
1. Left-to-right pass: `L[i] = max(lastSame[v], lastBit[k] for bits k not in v)`; then update `lastSame` and `lastBit` with `i`.
2. Right-to-left pass: `R = min(nextBit[k] for bits k not in v)`; add `(i - L[i]) * (R - i)`; update `nextBit`.
3. Return the 64-bit total.

## Complexity
- **Time:** O(31 * n).
- **Space:** O(n) for `L` and the value map.
