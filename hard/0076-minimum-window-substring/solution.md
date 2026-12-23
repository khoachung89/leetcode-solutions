# 76. Minimum Window Substring

**Difficulty:** Hard · **Tags:** Hash Table, String, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/minimum-window-substring/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given strings `s` and `t`, find the shortest contiguous piece of `s` that contains every character of `t`, counting repeats (if `t` has two `a`s, the piece needs at least two). Return `""` if no such piece exists. The shortest piece is unique when it exists.

## Idea

Use a **sliding window** `s[left..right]`. Grow it to the right until it covers `t`, then shrink it from the left as long as it still covers `t`; every covering window we see is a candidate.

To check coverage in O(1), keep:

- `need[c]`: how many more copies of `c` the window still needs. It starts as the count of `c` in `t` and goes down as the window takes in `c`. A negative value means the window has spare copies.
- `missing`: the number of characters of `t` still not covered. It drops by one only when the window takes in a character whose `need` was still positive. The window covers `t` exactly when `missing == 0`.

When the window is valid, characters on the left with `need < 0` are spare and can be dropped without breaking coverage. After recording the window, drop one more character (a needed one) so the search continues with the next window.

## Steps

1. Fill `need` from `t`; set `missing = len(t)`, `left = 0`.
2. For each `right`, with `c = s[right]`:
   - if `need[c] > 0`, decrease `missing`; then decrease `need[c]`.
   - If `missing == 0`:
     - while `need[s[left]] < 0`: increase it and move `left` right;
     - record `s[left..right]` if it is the shortest so far;
     - increase `need[s[left]]`, increase `missing`, move `left` right.
3. Return the best window, or `""` if none was recorded.

## Complexity

- **Time:** O(|s| + |t|): each index enters and leaves the window at most once.
- **Space:** O(1): a fixed table of 128 counters for ASCII letters.
