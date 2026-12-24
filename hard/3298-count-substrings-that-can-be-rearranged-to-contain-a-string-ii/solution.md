# 3298. Count Substrings That Can Be Rearranged to Contain a String II

**Difficulty:** Hard · **Tags:** Hash Table, String, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/count-substrings-that-can-be-rearranged-to-contain-a-string-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the substrings of `word1` that can be rearranged so that `word2` is a prefix. That is the same as counting substrings that contain every letter of `word2` at least as many times as `word2` does.

## Idea

Containing `word2`'s letters is monotone: if a window contains them, every longer window with the same start does too. So for each start `left` there is a smallest end, and every end from there to the end of the string works, giving `n - right + 1` substrings when the window is `word1[left:right]`. As `left` moves right, that smallest end never moves left, which is the classic two-pointer sliding window. To test "contains" in O(1), keep `need[c]` (how many more of letter `c` the window still needs, possibly negative) and `missing`, the number of `word2` letters not yet covered.

Part II has the same idea with a stricter memory limit, which this solution already meets: only 26 counters, no extra arrays.

## Steps

1. Fill `need` from `word2`; set `missing = len(word2)` and `right = 0`.
2. For each `left`: extend `right` while `missing > 0`, decreasing `need` and `missing` (only when the letter was still needed).
3. If `missing > 0` after reaching the end, stop: no later start works either.
4. Otherwise add `n - right + 1`, then remove `word1[left]` from the window (increase its `need`; if it becomes positive, `missing` grows).
5. Return the total as a 64-bit number.

## Complexity

- **Time:** O(n + m).
- **Space:** O(1) (26 counters).
