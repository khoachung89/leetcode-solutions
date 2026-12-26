# 1299. Replace Elements with Greatest Element on Right Side

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/replace-elements-with-greatest-element-on-right-side/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Overwrite each element with the largest value that stands strictly after it; the last element becomes -1. Return the array.

## Idea

Scanning left to right would need the maximum of a shrinking suffix each time, O(n²) if recomputed. Scanning right to left turns it around: the maximum of everything to the right is a single running value that only needs one update per step. Write that running value into the current slot, then fold the old value of the slot into the maximum. Starting the running value at -1 handles the last element for free.

## Steps

1. Set `best = -1`.
2. For `i` from the end down to 0: save `cur = arr[i]`, set `arr[i] = best`, then `best = max(best, cur)`.
3. Return `arr`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1) extra; the array is updated in place.
