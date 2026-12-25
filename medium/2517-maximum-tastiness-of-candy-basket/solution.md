# 2517. Maximum Tastiness of Candy Basket

**Difficulty:** Medium · **Tags:** Array, Binary Search, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-tastiness-of-candy-basket/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick `k` distinct candies from a price list. A basket's tastiness is the smallest price difference between any two of its candies. Return the largest tastiness any basket can reach.

## Idea

After sorting, the smallest difference in a chosen set is the smallest gap between neighbours in that set. Asking "can every neighbouring gap be at least `d`?" is easy: take the cheapest candy, then always the next candy at least `d` more expensive. Taking the earliest possible candy never hurts, so this greedy finds the largest set with gaps of at least `d`. Feasibility is monotone in `d` (a smaller gap is easier), so binary search the largest feasible `d`. The answer cannot exceed `(max - min) / (k - 1)`.

## Steps

1. Sort the prices.
2. Binary search `d` in `[0, (max - min) / (k - 1)]`, rounding the midpoint up.
3. For a candidate `d`, walk the sorted prices greedily and count how many candies can be taken; it is feasible if the count reaches `k`.
4. Keep the largest feasible `d`.

## Complexity

- **Time:** O(n log n + n log R), where R is the price range.
- **Space:** O(n) for the sorted copy.
