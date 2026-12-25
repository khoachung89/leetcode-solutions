# 4014. Minimum Total Price After Applying Discounts

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-total-price-after-applying-discounts/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each item has a price and each coupon a percentage. A coupon may go on at most one item and an item may take at most one coupon. Find the smallest possible total of the final (unrounded) prices.

## Idea

Minimising the total is the same as maximising the savings, and a coupon `d` on price `p` saves `p · d / 100`. Two greedy facts settle the assignment:

- Use as many coupons as possible (`k = min(#items, #coupons)`): every coupon saves something.
- The best `k` coupons should go to the `k` most expensive items, and within those the largest percentage to the largest price. This is the rearrangement inequality: for sorted sequences, the sum of products is largest when both are sorted the same way. Swapping any "crossed" pair can only increase the savings.

Keep everything in integers (hundredths of a unit) and divide by 100 once at the end, so no rounding creeps in until the last step.

## Steps

1. Sort prices and discounts in decreasing order.
2. `saved = sum(p[i] · d[i])` for `i < min(len(p), len(d))`.
3. Return `(100 · sum(prices) - saved) / 100`.

## Complexity

- **Time:** O(n log n + m log m) for the sorts.
- **Space:** O(n + m) for the sorted copies.
