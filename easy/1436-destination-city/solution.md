# 1436. Destination City

**Difficulty:** Easy · **Tags:** Array, Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/destination-city/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The direct routes between cities form a single chain with no loops. Return the city where the chain ends.

## Idea

In a chain, every city except the last has an outgoing route. So the destination is the one city that appears as an endpoint of some route but never as a starting point (its out-degree is 0). Put all starting cities in a set and look for the endpoint missing from it.

## Steps

1. Build a set of `path[0]` over all routes.
2. Return the first `path[1]` that is not in the set.

## Complexity

- **Time:** O(total length of the city names), for hashing.
- **Space:** O(n) for the set.
