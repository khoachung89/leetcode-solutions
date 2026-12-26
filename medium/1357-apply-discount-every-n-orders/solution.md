# 1357. Apply Discount Every n Orders

**Difficulty:** Medium · **Tags:** Array, Hash Table, Design · [Problem on LeetCode](https://leetcode.com/problems/apply-discount-every-n-orders/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a till for a shop. It knows each product's unit price, and every `n`-th customer gets a percentage discount. For each customer's list of products and quantities, return the amount to pay.

## Idea

Two small pieces of state are enough: a hash map from product id to price, so each line of a bill costs O(1), and a counter of customers served. The discount applies exactly when the counter is a multiple of `n`.

## Steps

1. Constructor: store `n` and `discount`, fill the map `product -> price`, set `count = 0`.
2. `getBill(product, amount)`:
   - increment `count`;
   - sum `price[product[i]] * amount[i]` over the lines;
   - if `count % n == 0`, return `bill * (100 - discount) / 100`, else return `bill`.

The answer is a floating-point number, compared with a tolerance.

## Complexity

- **Time:** O(P) for the constructor (P products) and O(k) per bill with k lines.
- **Space:** O(P) for the price map.
