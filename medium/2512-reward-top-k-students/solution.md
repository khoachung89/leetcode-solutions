# 2512. Reward Top K Students

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/reward-top-k-students/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each student has a feedback report. Every positive word in it is worth 3 points and every negative word costs 1 point. Rank students by points (higher first, ties broken by smaller id) and return the ids of the top `k`.

## Idea

Put all positive and negative words in one hash map from word to its weight (`+3` or `-1`), so scoring a report is a single pass over its words with O(1) lookups. Then the ranking is an ordinary sort with a two-part key. The two word lists never share a word, so a single map is safe.

## Steps

1. Build `weight[word]` = 3 for positive words and -1 for negative words.
2. For each report, split on spaces and sum the weights of its words.
3. Sort the `(points, id)` pairs by points descending, then id ascending.
4. Return the first `k` ids.

A size-`k` heap would give O(n log k) for the ranking, but the plain sort is simpler and fast enough.

## Complexity

- **Time:** O(P + N + L + n log n), where `P`, `N` are the sizes of the word lists, `L` the total report length and `n` the number of students.
- **Space:** O(P + N + n).
