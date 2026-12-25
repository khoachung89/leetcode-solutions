# 39. Combination Sum

**Difficulty:** Medium · **Tags:** Array, Backtracking · [Problem on LeetCode](https://leetcode.com/problems/combination-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a set of distinct positive numbers and a target, list every multiset of those numbers (each number may be picked any number of times) whose sum equals the target. Each combination should appear once, in any order.

## Idea

Build combinations one number at a time and undo the choice when we come back (backtracking). To avoid producing the same combination in two orders, such as `[2, 3]` and `[3, 2]`, we only ever pick numbers at or after the index of the last one we picked. Because a number may be reused, the recursive call starts again from the *same* index rather than the next one.

Sorting the candidates first lets us stop the loop as soon as a candidate is larger than what is left of the target: everything after it is larger too.

## Steps

1. Sort the candidates.
2. `backtrack(start, remaining)` with a shared `path`:
   - If `remaining == 0`, record a copy of `path`.
   - Otherwise, for each index `i` from `start` onward:
     - If `candidates[i] > remaining`, break.
     - Push `candidates[i]`, call `backtrack(i, remaining - candidates[i])`, then pop it.
3. Call `backtrack(0, target)` and return the recorded combinations.

## Complexity

- **Time:** exponential in the worst case. The search tree has depth at most `target / min(candidates)`, and each found combination costs O(length) to copy. Pruning on sorted input cuts most dead branches early.
- **Space:** O(target / min(candidates)) for the recursion and the current path, plus the output.
