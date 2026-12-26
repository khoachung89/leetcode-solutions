# 1403. Minimum Subsequence in Non-Increasing Order

**Difficulty:** Easy · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-subsequence-in-non-increasing-order/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick as few elements as possible so that their sum is strictly larger than the sum of the elements left behind; among equally short picks prefer the largest sum, and return the pick sorted from largest to smallest.

## Idea

To beat the rest with as few elements as possible, every element we take should be as large as possible. Taking the largest values first both minimises the count and maximises the sum for that count, so a greedy pass over the array sorted in descending order gives the answer.

## Steps

1. Compute the total sum.
2. Sort the values in descending order.
3. Append values one by one, keeping a running sum `taken`.
4. Stop as soon as `taken > total - taken`; the list built so far is already in non-increasing order.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the sorted copy and the result.
