# 1784. Check if Binary String Has at Most One Segment of Ones

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/check-if-binary-string-has-at-most-one-segment-of-ones/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a binary string with no leading zeros (so it begins with `1`), decide whether all of its ones form one contiguous block.

## Idea

The string opens with a block of ones. A second block of ones can only start right after a zero, which means the two characters `0` then `1` appear next to each other somewhere. Conversely, if `"01"` never appears, then once the first zero shows up every later character is zero. So the answer is simply whether `"01"` is absent.

## Steps

1. Return true if `s` does not contain the substring `"01"`, false otherwise.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
