# 3574. Maximize Subarray GCD Score

**Difficulty:** Hard · **Tags:** Array, Math, Enumeration, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/maximize-subarray-gcd-score/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You may double up to `k` array elements, each at most once. Then choose a subarray; its score is its length times the gcd of its elements. Return the largest score possible.

## Idea

Doubling only changes the power of two in a number, so it can only change the gcd's power of two. The gcd's power of two is the smallest power of two among the elements. Raising it requires doubling **every** element that has that smallest power, and since each element doubles at most once, the gcd can at best double. So for a fixed subarray:

- score = length · gcd · 2 if the number of elements with the minimal power of two is at most `k`,
- score = length · gcd otherwise.

With n ≤ 1500 we can enumerate every subarray by its left end and extend to the right, updating the gcd, the minimal power of two and its count in O(1) amortised (plus the gcd step).

## Steps

1. Precompute the exponent of 2 (trailing zero bits) of each element.
2. For each left end `l`, set `g = 0`, `low = ∞`, `cnt = 0`.
3. For each right end `r`: `g = gcd(g, nums[r])`; update `low`/`cnt` with the exponent of `nums[r]`.
4. Score the window with the rule above and keep the maximum (use 64-bit integers).

## Complexity

- **Time:** O(n² log V) for the gcd updates.
- **Space:** O(n).
