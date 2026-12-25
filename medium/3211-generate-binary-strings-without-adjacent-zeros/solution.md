# 3211. Generate Binary Strings Without Adjacent Zeros

**Difficulty:** Medium · **Tags:** String, Backtracking, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/generate-binary-strings-without-adjacent-zeros/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
List every binary string of length `n` in which no two `0`s stand next to each other (equivalently, every length-2 window holds at least one `1`). Any order is fine.

## Idea
Build the string left to right. A `1` can always be placed; a `0` can be placed only at the start or right after a `1`. Pruning at the moment of choice means every leaf of the recursion is a valid string, so the work is proportional to the output, whose size grows like the Fibonacci numbers (`F(n + 2)` strings).

## Steps
1. Recurse with the current prefix.
2. At length `n`, record the prefix.
3. Otherwise, if the prefix is empty or ends in `1`, try `0`; always try `1`.

## Complexity
- **Time:** O(n * F(n + 2)), the number of strings times their length.
- **Space:** O(n) for the recursion, plus the output.
