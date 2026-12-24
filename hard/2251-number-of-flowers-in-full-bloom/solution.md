# 2251. Number of Flowers in Full Bloom

**Difficulty:** Hard · **Tags:** Array, Hash Table, Binary Search, Sorting, Prefix Sum, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/number-of-flowers-in-full-bloom/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each flower blooms over a closed time interval. Each person arrives at one moment. For every person, report how many flowers are blooming at that moment.

## Idea

A flower blooms at time `t` exactly when it has started (`start <= t`) and has not yet finished (`end >= t`). Every flower that has finished before `t` (`end < t`) also started before `t`, so:

`blooming(t) = #(start <= t) - #(end < t)`.

The two counts do not care which start belongs to which end, so sort all starts and all ends as two independent lists. Each count is then one binary search: an upper bound of `t` in the starts and a lower bound of `t` in the ends.

## Steps

1. Copy the starts into one array and the ends into another; sort both.
2. For each arrival time `t`:
   - `a` = number of starts `<= t` (index of the first start `> t`);
   - `b` = number of ends `< t` (index of the first end `>= t`);
   - the answer is `a - b`.
3. Return the answers in the people's original order.

## Complexity

- **Time:** O((n + p) log n) for sorting and two binary searches per person.
- **Space:** O(n) for the two sorted arrays (plus the output).
