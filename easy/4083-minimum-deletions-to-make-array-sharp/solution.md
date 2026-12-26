# 4083. Minimum Deletions to Make Array Sharp

**Difficulty:** Easy · **Tags:** Array, Greedy, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/minimum-deletions-to-make-array-sharp/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Delete as few elements as possible so that in what remains no two neighbours have XOR equal to zero.

## Idea
`x XOR y = 0` exactly when `x = y`, so the goal is a subsequence with no two equal neighbours. From a run of equal consecutive values at most one element can survive (any two survivors of the run would end up next to each other), and keeping one element per run works. So the answer is the number of indexes `i` with `nums[i] == nums[i-1]`.

## Steps
1. Count positions `i ≥ 1` where `nums[i]` equals `nums[i - 1]`.
2. Return the count.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
