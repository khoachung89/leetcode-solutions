# 2115. Find All Possible Recipes from Given Supplies

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Graph Theory, Topological Sort, Directed Acyclic Graph · [Problem on LeetCode](https://leetcode.com/problems/find-all-possible-recipes-from-given-supplies/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each recipe lists the ingredients it needs, and an ingredient may itself be another recipe. Starting from an unlimited stock of some basic supplies, return every recipe that can eventually be cooked, in any order.

## Idea

Draw an edge from every ingredient to each recipe that uses it. A recipe becomes cookable exactly when all of its incoming edges come from things we already have. That is Kahn's topological sort: keep, for each recipe, the number of ingredients still missing; start a queue with the supplies; every item taken from the queue lowers the counter of the recipes that use it, and a recipe whose counter reaches zero is cooked and joins the queue as a new ingredient.

Recipes stuck in a cycle (A needs B, B needs A) or needing an ingredient that never appears simply never reach zero, so no cycle detection is needed.

## Steps

1. For each recipe store `need[r] = number of ingredients`, and add `r` to `users[ing]` for each ingredient.
2. Put all supplies in a queue.
3. Pop an item; for each recipe in `users[item]`, decrement `need[r]`; when it hits 0, record `r` and push it.
4. Return the recorded recipes.

## Complexity

- **Time:** O(R + I + S) hash operations, where I is the total number of ingredient entries.
- **Space:** O(R + I) for the counters and the reverse adjacency lists.

## Tests

Any order is accepted (`unordered` mode). Extra cases cover two recipes that need each other, a chain listed in reverse order, a missing ingredient, a recipe whose other ingredient is stuck in a cycle, and a mix where only one of several recipes is cookable.
