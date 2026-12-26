# 842. Split Array into Fibonacci Sequence

**Difficulty:** Medium · **Tags:** String, Backtracking · [Problem on LeetCode](https://leetcode.com/problems/split-array-into-fibonacci-sequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut a string of digits into at least three numbers so that every number from the third on is the sum of the two before it. Each number must fit in a signed 32-bit int and must not have a leading zero (a lone `0` is fine). Return any such list of numbers, or an empty list when the string cannot be cut that way.

## Idea

Once the first two numbers are chosen, the whole sequence is forced: the third must be their sum, the fourth the sum of the second and third, and so on. So the real search is only over the lengths of the first two pieces, at most about 10 x 10 choices because a piece longer than 10 digits exceeds 2^31 - 1.

A depth-first search expresses this naturally. At each position it reads one more digit at a time into the current value:

- a piece that starts with `0` may only be the single digit `0`;
- a value above `2^31 - 1` stops the loop (longer pieces only grow);
- once two numbers are in the sequence, the current value must equal their sum: smaller means "read more digits", larger means "give up on this branch".

Because of the last rule, from the third number on there is at most one candidate per position, so the search does not branch any more and is effectively linear.

## Steps

1. `dfs(i)`: if `i` is the end of the string, succeed when the sequence has at least 3 numbers.
2. For `j` from `i`, extend the value with digit `j`; stop on a leading zero or overflow.
3. With two or more numbers already chosen, compare the value with the sum of the last two: continue if smaller, stop if larger.
4. Append the value, recurse on `j + 1`; on failure remove it and keep extending.
5. Return the sequence if `dfs(0)` succeeds, else `[]`.

## Complexity

- **Time:** O(100 · n) in the worst case: at most ~10 choices for each of the first two numbers, then one forced linear check of the rest.
- **Space:** O(n) for the sequence and the recursion.
