# 2516. Take K of Each Character From Left and Right

**Difficulty:** Medium · **Tags:** Hash Table, String, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/take-k-of-each-character-from-left-and-right/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string over the letters `a`, `b` and `c` can only be eaten from its two ends, one character per minute. Find the fewest minutes after which you hold at least `k` of every letter, or `-1` if even the whole string is not enough.

## Idea

Whatever we take from the two ends, what stays behind is one contiguous middle block. So instead of choosing a prefix and a suffix, choose the block we leave. The block is allowed as long as, for every letter, the copies outside it are still at least `k`, i.e. the block holds at most `total[c] - k` of letter `c`. Minimising the minutes means maximising that block, which is a classic sliding window: grow the right edge, and shrink from the left whenever some letter goes over its limit.

## Steps

1. Count each letter in the whole string. If any count is below `k`, return `-1`.
2. Set `limit[c] = total[c] - k`.
3. Slide a window over the string; after adding `s[right]`, move `left` forward while that letter's count inside the window exceeds its limit.
4. Track the largest window length `best`.
5. Return `n - best`.

## Complexity

- **Time:** O(n), each index enters and leaves the window once.
- **Space:** O(1), three counters.
