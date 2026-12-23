# 710. Random Pick with Blacklist

**Difficulty:** Hard · **Tags:** Array, Hash Table, Math, Binary Search, Sorting, Randomized · [Problem on LeetCode](https://leetcode.com/problems/random-pick-with-blacklist/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Numbers `0 .. n-1` are on offer, except those in a blacklist. Build an object whose `pick()` returns one of the allowed numbers, each equally likely, while calling the random generator as little as possible. `n` can be huge, the blacklist is short.

## Idea

Let `m` be the blacklist size; exactly `bound = n - m` numbers are allowed. Draw one integer uniformly from `0 .. bound-1`. If it is allowed, return it. If it is blacklisted, it needs a stand-in, and the stand-ins come from the tail `bound .. n-1`: that tail has `m` slots, of which some are blacklisted, and the allowed ones are exactly as many as the blacklisted numbers in the head. So pair them up once in the constructor: every blacklisted number below `bound` maps to a distinct allowed number in the tail.

The draw hits each of the `bound` head slots with the same chance, and the map is a bijection from the head slots onto the allowed numbers, so every allowed number is equally likely, with one random call per pick and memory proportional to the blacklist only.

## Steps

1. `bound = n - len(blacklist)`; put the blacklist in a hash set.
2. Walk the blacklist with a pointer `tail` starting at `n - 1`. For each blacklisted `b < bound`: move `tail` down past blacklisted numbers, map `b -> tail`, then step `tail` down once more.
3. `pick()`: draw `x` uniformly from `0 .. bound-1`; return `remap[x]` if `x` is mapped, else `x`.

## Complexity

- **Time:** O(m) to build, O(1) per pick.
- **Space:** O(m) for the set and the map, independent of `n`.
