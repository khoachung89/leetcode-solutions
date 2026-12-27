# 1773. Count Items Matching a Rule

**Difficulty:** Easy · **Tags:** Array, String · [Problem on LeetCode](https://leetcode.com/problems/count-items-matching-a-rule/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each item is a triple of type, color and name. Given a rule (which of the three fields, and the value it must have), count the items that satisfy it.

## Idea

The rule key only selects a column: `type` is index 0, `color` index 1, `name` index 2. Translate it once, then compare that column of every item.

## Steps

1. Map `ruleKey` to its column index.
2. Count the items whose value in that column equals `ruleValue`.

## Complexity

- **Time:** O(n), one comparison per item.
- **Space:** O(1).
