# 1234. Replace the Substring for Balanced String

**Difficulty:** Medium · **Tags:** String, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/replace-the-substring-for-balanced-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string over the letters `Q`, `W`, `E`, `R` has a length divisible by 4. Replace one contiguous piece of it with anything of the same length so that all four letters appear equally often (`n / 4` times each). Return the shortest possible length of that piece.

## Idea

Whatever is inside the replaced piece can be rewritten freely, so only the characters **outside** it matter. A piece works exactly when no letter occurs more than `n / 4` times outside it: then the piece has room to top up every letter that is short. If a window works, every bigger window around it works too, which is what a two-pointer sliding window needs.

Keep the counts of the characters outside the window. Grow the window on the right; while it works, record its length and shrink it from the left.

## Steps

1. Count every letter. If no count exceeds `n / 4`, the string is already balanced: return 0.
2. For each `right`, remove `s[right]` from the outside counts.
3. While `left < n` and every outside count is at most `n / 4`: record `right - left + 1`, put `s[left]` back into the outside counts and move `left` forward.
4. Return the smallest length recorded.

## Complexity

- **Time:** O(n): each pointer moves at most n times and each check looks at 4 counts.
- **Space:** O(1): four counters.
