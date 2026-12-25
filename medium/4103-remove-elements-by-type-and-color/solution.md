# 4103. Remove Elements by Type and Color

**Difficulty:** Medium · **Tags:** Array, Stack · [Problem on LeetCode](https://leetcode.com/problems/remove-elements-by-type-and-color/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Elements have a type and a colour; you may delete exactly `groupSize[t]` adjacent elements that all share type `t` and one colour, after which the rest closes up. Decide whether everything can be deleted.

## Idea
Think of each (type, colour) pair as a letter and each deletion as the rule "a run of `g` equal letters may vanish". Two such deletions that overlap always involve the same letter and leave the same string, so the order of deletions does not matter: every maximal sequence of deletions ends in the same irreducible string. A stack of runs computes that string greedily: push each element onto the run on top (or start a new run), and delete the run the moment its length reaches its group size; the run below becomes the new top and can keep growing.

## Steps
1. Keep a stack of runs `(type, colour, length)`.
2. For each element, extend the top run if it has the same type and colour, otherwise push a new run of length 1.
3. If the top run's length equals `groupSize[type]`, pop it.
4. Everything can be removed exactly when the stack ends empty.

## Complexity
- **Time:** O(n).
- **Space:** O(n).
