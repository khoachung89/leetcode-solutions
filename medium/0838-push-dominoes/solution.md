# 838. Push Dominoes

**Difficulty:** Medium · **Tags:** Two Pointers, String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/push-dominoes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A row of dominoes is written as a string: `L` and `R` are dominoes pushed left or right at the start, `.` stands upright. Each second a falling domino knocks over its upright neighbour in its direction; one hit from both sides at the same moment stays upright. Return the final state.

## Idea

Simulating second by second can take O(n^2). Instead notice that an upright stretch of dots only depends on the two pushed dominoes around it. Add a virtual `L` before the string and a virtual `R` after it (neither pushes into the row) and look at each pair of consecutive letters `a ... b`:

- `R ... R` or `L ... L`: every dot between falls the same way.
- `R ... L`: the left half falls right, the right half falls left; with an odd number of dots the middle one is hit from both sides and stays up.
- `L ... R`: nothing reaches the dots, they stay up.

## Steps

1. Set `prev = -1`, `prevC = 'L'` (the virtual left end).
2. For `j = 0..n` take `c = s[j]`, or `'R'` when `j == n`; skip dots.
3. Fill the dots between `prev` and `j` by the rule for the pair `(prevC, c)`; for `R ... L` move two pointers inward writing `R` and `L` until they meet.
4. Set `prev = j`, `prevC = c` and go on. Return the joined string.

## Complexity

- **Time:** O(n), each position is written at most once.
- **Space:** O(n) for the mutable copy.
