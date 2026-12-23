# 41. First Missing Positive

**Difficulty:** Hard · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/first-missing-positive/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given an unsorted integer array, return the smallest positive integer that does not occur in it. The solution must run in linear time and use only constant extra memory.

## Idea

With `n` elements, the answer is always in `1..n+1`: at best the array holds exactly `1..n` and the answer is `n + 1`. So only values in `1..n` matter, and there are exactly `n` slots to hold them.

Use the array itself as the hash table: value `v` belongs at index `v - 1`. Swap each in-range value into its home slot. Afterwards, the first index `i` that does not hold `i + 1` reveals the missing number. Negatives, zeros, values above `n` and extra copies of a value are simply left in whatever slot they end up in.

## Steps

1. For each index `i`, while `nums[i]` is in `1..n` and its home `nums[nums[i] - 1]` does not already hold the same value, swap `nums[i]` into its home.
   - The "home already holds it" check stops an endless loop on duplicates such as `[1, 1]`.
2. Scan again: return `i + 1` for the first `i` with `nums[i] != i + 1`.
3. If every slot is correct, return `n + 1`.

Read the swapped index (`j = nums[i] - 1`) into a variable *before* swapping; otherwise the swap can read the value after it has already changed.

## Complexity

- **Time:** O(n). The inner loop can run many times for one `i`, but each swap puts one value into its final slot, so there are at most `n` swaps in total.
- **Space:** O(1) extra; the input array is reordered in place.
