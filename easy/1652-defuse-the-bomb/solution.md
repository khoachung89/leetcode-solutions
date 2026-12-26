# 1652. Defuse the Bomb

**Difficulty:** Easy · **Tags:** Array, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/defuse-the-bomb/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A circular array is rewritten all at once: with `k > 0` each entry becomes the sum of the `k` entries after it, with `k < 0` the sum of the `|k|` entries before it, and with `k = 0` every entry becomes 0.

## Idea
For every index the window has the same length and the same offset from the index, so moving from index `i` to `i + 1` shifts the window by one place: drop the element leaving on the left, add the one entering on the right. Indexes wrap with `% n`. For `k > 0` the window for index 0 is positions `1..k`; for `k < 0` it is `n+k..n-1`.

## Steps
1. If `k == 0`, return all zeros.
2. Set the window bounds for index 0 and sum that window.
3. For each `i` from 0 to `n - 1`: store the sum, subtract `code[start % n]`, move both bounds by one, add `code[end % n]`.
4. Return the result.

## Complexity
- **Time:** O(n).
- **Space:** O(1) besides the output.
