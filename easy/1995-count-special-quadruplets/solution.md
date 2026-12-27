# 1995. Count Special Quadruplets

**Difficulty:** Easy · **Tags:** Array, Hash Table, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/count-special-quadruplets/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count index quadruples `a < b < c < d` where the values at the first three positions add up to the value at the last.

## Idea

Four nested loops cost O(n^4). Move `c` to the other side: `nums[a] + nums[b] == nums[d] - nums[c]`. Now the left side only involves indexes up to `b` and the right side only indexes after `b`. Walk `b` from right to left; each step makes `c = b + 1` newly available, so add every difference `nums[d] - nums[c]` for that `c` to a hash map of counts. Then, for every `a < b`, the number of matching `(c, d)` pairs is the count stored under `nums[a] + nums[b]`.

## Steps

1. Keep a map from difference to count, initially empty.
2. For `b` from `n - 3` down to 1: with `c = b + 1`, add `nums[d] - nums[c]` for every `d > c` to the map.
3. For every `a < b`, add `map[nums[a] + nums[b]]` to the answer.

## Complexity

- **Time:** O(n^2): each `(c, d)` pair is inserted once and each `(a, b)` pair is looked up once.
- **Space:** O(n^2) in the worst case for the map (at most 199 distinct differences given the value range).
