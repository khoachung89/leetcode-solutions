# 2353. Design a Food Rating System

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Design, Heap (Priority Queue), Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/design-a-food-rating-system/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each food has a cuisine and a rating. Support changing a food's rating and asking for the best food of a cuisine: the one with the highest rating, ties going to the alphabetically smaller name.

## Idea

Each query looks at one cuisine only, so keep one **max-heap per cuisine**, ordered by rating (higher first) and then by name (smaller first). Updating an entry in place inside a heap is awkward, so use **lazy deletion**: on a rating change, push a fresh `(newRating, food)` entry and leave the old one in the heap. A hash map holds every food's current rating; an entry whose rating differs from the map is stale, and `highestRated` pops stale entries off the top before answering. The top can never be a stale entry with a *lower* rating than the real one hiding below, because the fresh entry is also in the heap and is compared fairly.

## Steps

1. Constructor: record each food's rating and cuisine in two maps and push `(rating, food)` into its cuisine's heap.
2. `changeRating(food, r)`: update the rating map and push `(r, food)` into the food's cuisine heap.
3. `highestRated(c)`: while the top entry's rating differs from the map's rating for its food, pop it; return the top's food.

Names are compared by character code (ordinal comparison in C#), which is the lexicographic order of lowercase names.

## Complexity

- **Time:** O(n log n) to build, then O(log(n + u)) amortised per call, where u is the number of rating changes (every entry is pushed once and popped at most once).
- **Space:** O(n + u).
