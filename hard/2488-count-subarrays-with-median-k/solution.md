# 2488. Count Subarrays With Median K

**Difficulty:** Hard · **Tags:** Array, Hash Table, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/count-subarrays-with-median-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array is a permutation of `1..n`. Count the contiguous pieces whose median (the middle value after sorting, the left one of the two middles for even length) equals `k`.

## Idea

Such a piece must contain `k`. Only the comparison with `k` matters, so replace each other value by `+1` (bigger than `k`) or `-1` (smaller). With all values distinct, `k` is the median exactly when the number of bigger values equals the number of smaller ones (odd length) or is one more (even length): the balance is `0` or `1`.

Split the piece at `k`'s position `p`: a left part ending just before `p` and a right part starting at `p`. Record how often each left balance occurs; for each right balance `r` the left balance must be `-r` or `1 - r`.

## Steps

1. Find `p`, the index of `k`.
2. Walk left from `p - 1` to `0`, keeping the running balance; count each balance in a map that starts with `{0: 1}` (empty left part).
3. Walk right from `p` to the end, keeping the right balance (`k` itself adds nothing).
4. For each right end add `count[-r] + count[1 - r]`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the balance map.
