# 135. Candy

**Difficulty:** Hard · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/candy/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Children stand in a row, each with a rating. Everyone gets at least one candy, and a child rated higher than an adjacent child must get more than that neighbour. Return the smallest total number of candies.

## Idea

The rule has two independent halves: "more than my left neighbour if I beat them" and "more than my right neighbour if I beat them". Each half alone is easy to satisfy minimally with one sweep in its own direction. Taking the larger of the two requirements at every position satisfies both, and it is still minimal because each child gets exactly the largest amount some constraint forces.

## Steps

1. Give everyone 1 candy.
2. Sweep left to right: if `ratings[i] > ratings[i-1]`, set `candies[i] = candies[i-1] + 1`.
3. Sweep right to left: if `ratings[i] > ratings[i+1]`, set `candies[i] = max(candies[i], candies[i+1] + 1)`.
4. Return the sum.

Equal neighbours put no constraint on each other, so `[1, 2, 2]` needs only `1 + 2 + 1`.

## Complexity

- **Time:** O(n), two passes.
- **Space:** O(n) for the candy array (an O(1) slope-counting version exists but is harder to get right).
