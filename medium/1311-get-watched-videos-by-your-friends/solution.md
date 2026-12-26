# 1311. Get Watched Videos by Your Friends

**Difficulty:** Medium · **Tags:** Array, Hash Table, Breadth-First Search, Graph Theory, Sorting · [Problem on LeetCode](https://leetcode.com/problems/get-watched-videos-by-your-friends/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

People form an undirected friendship graph, and each person has a list of watched videos. Take the people whose shortest friendship distance from a given person is exactly `level`, count how often each video appears in their lists, and return the videos ordered by that count ascending, ties by name.

## Idea

"Shortest distance exactly k" is what BFS gives level by level. Run BFS from `id` for `level` rounds, each round expanding the whole current frontier and skipping anyone already seen (so a person reachable in fewer steps is never counted at a larger distance). The last frontier is the required set of people. Then it is just a frequency count with a hash map and a sort by the pair `(count, name)`.

## Steps

1. `seen = {id}`, `frontier = [id]`.
2. Repeat `level` times: build the next frontier from all unseen friends of the current frontier, marking them seen.
3. Count every video watched by people in the final frontier.
4. Sort the distinct videos by `(count, name)` and return them.

## Complexity

- **Time:** O(n + e + w + u log u), where `e` is the number of friendship entries, `w` the number of videos in the counted lists and `u` the number of distinct videos.
- **Space:** O(n + u).
