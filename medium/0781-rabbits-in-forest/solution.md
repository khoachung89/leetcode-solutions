# 781. Rabbits in Forest

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math, Greedy · [Problem on LeetCode](https://leetcode.com/problems/rabbits-in-forest/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Some rabbits were each asked how many other rabbits share their colour, and the answers are in an array. Return the fewest rabbits the forest could contain.

## Idea

A rabbit that answers `a` belongs to a colour group of exactly `a + 1` rabbits. Rabbits giving the same answer should share groups as much as possible, but a group holds at most `a + 1` of them. So `c` rabbits answering `a` need `ceil(c / (a + 1))` groups, each contributing `a + 1` rabbits, including the ones nobody asked. Different answers can never share a group.

## Steps

1. Count how many rabbits gave each answer.
2. For each answer `a` with count `c`, add `ceil(c / (a + 1)) * (a + 1)`.
3. Return the sum.

## Complexity

- **Time:** O(n).
- **Space:** O(m) for the counts, m = number of distinct answers.
