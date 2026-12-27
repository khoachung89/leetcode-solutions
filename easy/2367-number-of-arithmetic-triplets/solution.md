# 2367. Number of Arithmetic Triplets

**Difficulty:** Easy · **Tags:** Array, Hash Table, Two Pointers, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/number-of-arithmetic-triplets/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a strictly increasing array and a step `diff`, count the index triples `i < j < k` whose values go up by exactly `diff` twice: `nums[j] - nums[i] = diff` and `nums[k] - nums[j] = diff`.

## Idea

Because the values are strictly increasing, they are distinct and a value determines its index. A triple is fully fixed by its largest value `x`: the other two must be `x - diff` and `x - 2 * diff`, and they automatically sit to the left. So treat each element as the last one of a triple and ask a set whether both partners appeared earlier.

## Steps

1. Keep a set `seen` and `count = 0`.
2. For each `x`: if `x - diff` and `x - 2 * diff` are both in `seen`, add 1.
3. Add `x` to `seen`.
4. Return `count`.

## Complexity

- **Time:** O(n) with O(1) average set lookups.
- **Space:** O(n) for the set.
