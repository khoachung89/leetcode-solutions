# 989. Add to Array-Form of Integer

**Difficulty:** Easy · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/add-to-array-form-of-integer/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A number is given as a list of its decimal digits (most significant first), possibly far too long to fit in any integer type. Add an ordinary integer `k` to it and return the sum in the same digit-list form.

## Idea

Do column addition from the right, but instead of keeping a separate carry, fold the current digit into `k` itself: `k += digit`, emit `k % 10`, then `k //= 10`. What remains of `k` is both the carry and the not-yet-added part of the original `k`, so the loop simply runs while digits remain or `k` is non-zero.

## Steps

1. Start at the last digit of `num`.
2. While there are digits left or `k > 0`: add the current digit (if any) to `k`, append `k % 10`, and divide `k` by 10.
3. The digits were produced least significant first, so reverse the result.

## Complexity

- **Time:** O(max(n, log k)).
- **Space:** O(max(n, log k)) for the output.
