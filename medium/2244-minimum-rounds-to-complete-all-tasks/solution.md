# 2244. Minimum Rounds to Complete All Tasks

**Difficulty:** Medium · **Tags:** Array, Hash Table, Greedy, Counting · [Problem on LeetCode](https://leetcode.com/problems/minimum-rounds-to-complete-all-tasks/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each task has a difficulty level. In one round you finish either two or three tasks that share a level. Return the fewest rounds that finish everything, or `-1` if some task can never be finished.

## Idea

Levels are independent, so only how many tasks each level has matters. For a count `c`:

- `c = 1` cannot be written as a sum of 2s and 3s, so the answer is `-1`.
- Otherwise use as many 3s as possible and patch the remainder: remainder 0 needs `c / 3` rounds; remainder 1 swaps one 3 for two 2s (`(c - 4) / 3 + 2`); remainder 2 adds one 2. All three cases equal `ceil(c / 3)`, and fewer rounds are impossible because each round handles at most 3 tasks.

## Steps

1. Count the tasks per level with a hash map.
2. If any count is 1, return `-1`.
3. Otherwise add `(c + 2) // 3` for every count and return the total.

## Complexity

- **Time:** O(n) to count and sum.
- **Space:** O(d) for the map, where d is the number of distinct levels.
