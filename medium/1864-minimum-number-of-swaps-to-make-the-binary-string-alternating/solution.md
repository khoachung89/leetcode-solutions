# 1864. Minimum Number of Swaps to Make the Binary String Alternating

**Difficulty:** Medium · **Tags:** String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-binary-string-alternating/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Swapping any two characters of a binary string (not necessarily neighbours) costs one move. Return the fewest moves that make no two adjacent characters equal, or -1 if that can never happen.

## Idea

Swaps never change how many `0`s and `1`s there are, so an alternating result is only possible when the two counts differ by at most one. There are just two alternating targets, `0101...` and `1010...`, and the counts decide which of them are reachable (both if the counts are equal, otherwise only the one that starts with the majority character). Against a fixed target, the misplaced characters come in pairs: every `1` sitting where a `0` should be is matched by a `0` sitting where a `1` should be, and one swap fixes such a pair. So the cost of a target is half its number of mismatches.

## Steps

1. Count ones and zeros. If they differ by more than one, return -1.
2. For each target the counts allow (starting with `0` when zeros >= ones, with `1` when ones >= zeros), count positions where `s` differs from it.
3. Return the smallest half-mismatch count.

## Complexity

- **Time:** O(n), at most two passes over the string.
- **Space:** O(1).
