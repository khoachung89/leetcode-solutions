# 1029. Two City Scheduling

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/two-city-scheduling/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

There are `2n` people, each with a price for flying to city A and a price for city B. Send exactly `n` to each city so that the total price is as small as possible.

## Idea

Pretend everyone first goes to B. Moving a person to A then changes the total by `a - b`. We must move exactly `n` people, so we move the `n` people with the smallest `a - b` (the ones who save the most, or lose the least, by going to A). Sorting by `a - b` and splitting the list in half does exactly that.

## Steps

1. Sort the people by `a - b` ascending.
2. The first `n` go to A (add their `a`), the rest go to B (add their `b`).
3. Return the sum.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the sorted copy (O(log n) if sorting in place).
