# 1947. Maximum Compatibility Score Sum

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask, Hungarian Algorithm, Bipartite Graph, Successive Shortest Path Algorithm, Matching (Graph), Perfect Matching, Minimum-Cost Flow, Flow Network · [Problem on LeetCode](https://leetcode.com/problems/maximum-compatibility-score-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

There are `m` students and `m` mentors (at most 8 each), and each of them answered the same yes/no survey. The score of a student-mentor pair is the number of questions they answered alike. Pair everyone one-to-one so that the total score is as large as possible.

## Idea

This is a maximum-weight perfect matching, but `m <= 8` makes a subset DP the simplest exact method. Hand out mentors to students in order: student 0 first, then student 1, and so on. The only thing that matters for the future is *which* mentors are already taken, a set we store as a bitmask. The number of set bits tells us which student is next, so the mask alone is the state.

`dp[mask]` is the best total after the first `popcount(mask)` students received exactly the mentors in `mask`. From each state, try every free mentor for the next student.

Trying all `m!` permutations (40 320 for `m = 8`) also passes, but the DP does `2^m · m` steps (about 2 000) and is the pattern that scales to similar problems.

## Steps

1. Precompute `score[i][j]` for every student `i` and mentor `j`.
2. Set `dp[0] = 0` and every other entry to "unreached".
3. For each reached `mask` in increasing order, let `i = popcount(mask)`; for each mentor `j` not in `mask`, relax `dp[mask | 1 << j]` with `dp[mask] + score[i][j]`.
4. Return `dp[full mask]`.

## Complexity

- **Time:** O(m² · n + 2^m · m), where `n` is the number of questions.
- **Space:** O(m² + 2^m).
