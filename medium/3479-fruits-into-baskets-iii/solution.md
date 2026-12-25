# 3479. Fruits Into Baskets III

**Difficulty:** Medium · **Tags:** Array, Binary Search, Segment Tree, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/fruits-into-baskets-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same rule as part II (each fruit, in order, takes the leftmost free basket with enough capacity; count the fruits left over), but with sizes up to 10^5, so the quadratic scan is too slow.

## Idea

We need "the leftmost position whose value is at least `f`", then we remove that position. A max segment tree over the capacities answers this by descending from the root: go left whenever the left child's maximum is at least `f`, otherwise go right. Removing a basket means setting its leaf to 0 and refreshing the maxima on the way up.

## Steps

1. Build a max segment tree over `baskets`.
2. For each fruit `f`: if the root maximum is below `f`, count it as unplaced.
3. Otherwise descend to the leftmost leaf with value `>= f`, set it to 0 and update its ancestors.

## Complexity

- **Time:** O(n log n).
- **Space:** O(n) for the tree.
