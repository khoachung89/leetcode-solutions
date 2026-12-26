# 1817. Finding the Users Active Minutes

**Difficulty:** Medium · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/finding-the-users-active-minutes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Each log line says a user did something at a given minute. A user's active-minute count is the number of distinct minutes they appear in. Return an array of length `k` whose position `j` (1-based) counts the users with exactly `j` active minutes.

## Idea
Group the logs by user and deduplicate the minutes with a set. Then the size of each user's set tells which bucket to increment.

## Steps
1. Build a map from user id to a set of minutes.
2. Create `answer` of `k` zeros.
3. For each user's set, increment `answer[size - 1]`.

## Complexity
- **Time:** O(n) average for n log lines.
- **Space:** O(n) for the map of sets.
