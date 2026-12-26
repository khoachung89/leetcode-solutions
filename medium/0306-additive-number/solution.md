# 306. Additive Number

**Difficulty:** Medium · **Tags:** String, Backtracking · [Problem on LeetCode](https://leetcode.com/problems/additive-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a string of digits can be cut into at least three numbers, none with a leading zero (a lone `0` is fine), where every number after the first two equals the sum of the two before it.

## Idea

Once the first two numbers are chosen, the rest of the sequence is forced: the third must be their sum, the fourth the sum of the second and third, and so on. So the only real choice is where the first two numbers end, which is O(n²) pairs of lengths. For each pair we walk forward, checking that the string continues with the expected sum. Adding the numbers as decimal strings avoids any overflow, whatever the length.

## Steps

1. For each length `i` of the first number and `j` of the second (leaving at least one digit for a third):
   - stop growing a number past one digit if it starts with `0`.
2. `follows(a, b, start)`: while `start < n`, compute `c = a + b` as a string; if `num` does not continue with `c` at `start`, fail; otherwise move `start` past `c` and shift `a, b = b, c`.
3. Return true for the first pair that follows to the end; false if none does.

## Complexity

- **Time:** O(n³): O(n²) starting pairs, each checked in O(n) digit work.
- **Space:** O(n) for the strings being added.
