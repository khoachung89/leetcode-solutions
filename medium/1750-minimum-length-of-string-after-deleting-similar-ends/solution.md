# 1750. Minimum Length of String After Deleting Similar Ends

**Difficulty:** Medium · **Tags:** Two Pointers, String · [Problem on LeetCode](https://leetcode.com/problems/minimum-length-of-string-after-deleting-similar-ends/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string of the letters `a`, `b` and `c` may repeatedly lose a non-empty run of one character from its front and a run of the same character from its back, as long as the two runs do not overlap. Return the shortest length that can be left.

## Idea

The moves are forced. If the two ends hold different characters, nothing can be removed. If they match, it never hurts to remove the whole run of that character at each end: a shorter removal leaves the same character at the end, which only blocks or delays the next move. So two pointers walk inwards, each time swallowing every copy of the shared end character.

One subtlety: a move needs two different positions. With `l == r` (a single character left) the loop stops and the answer is 1. But once a move starts with `l < r`, the inner loops may swallow the whole remainder, as in `"aa"` or `"aaa"`: everything goes, the right pointer ends left of the left one, and the answer is 0.

## Steps

1. Set `l = 0`, `r = len(s) - 1`.
2. While `l < r` and `s[l] == s[r]`: let `c = s[l]`; move `l` right while `l <= r` and `s[l] == c`; move `r` left while `l <= r` and `s[r] == c`.
3. Return `r - l + 1` (this is 0 when the pointers crossed).

## Complexity

- **Time:** O(n); each pointer only moves inwards.
- **Space:** O(1).
