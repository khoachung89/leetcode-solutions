# 4037. Maximum Valid Split Positions II

**Difficulty:** Hard · **Tags:** Array, Math, Enumeration, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/maximum-valid-split-positions-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Same as problem 4035 (delete at most one element, then count cut points whose two sides have equal gcd, maximise), but with up to `10^5` elements.

## Idea
Let `G` be the gcd of the whole (remaining) array. Both sides of any cut are multiples of `G` and their gcd together is `G`, so "left gcd = right gcd" means both are exactly `G`. Prefix gcds only shrink, so they equal `G` from some first index `L` on; suffix gcds equal `G` up to some last index `S`. The number of valid cuts is `max(0, S - L)`.

For a deletion at `j`, the new total gcd is `gcd(pre[j-1], suf[j+1])`. `L` is either inside the left part (prefix gcds there are untouched: binary search `pre`) or inside the right part, where the prefix gcd is `gcd(pre[j-1], gcd(nums[j+1..q]))`, still monotone in `q`: binary search with a sparse table for range gcd. `S` is found symmetrically. Convert `L` and `S` to positions in the shortened array and take the best `S - L`.

## Steps
1. Build prefix gcds, suffix gcds and a sparse table for range gcd.
2. Score the array without deletion as `S - L` (at least 0).
3. For each `j`, compute the new gcd, locate `L` and `S` by binary search on the correct side, shift indexes after `j` by one, and update the best.

## Complexity
- **Time:** O(n log n log V).
- **Space:** O(n log n).
