# 3457. Eat Pizzas!

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/eat-pizzas/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pizzas are eaten four per day until none remain. On odd-numbered days you gain the weight of the heaviest of the four, on even-numbered days the weight of the second heaviest. Maximise the total gain.

## Idea

The order of days does not matter to which pizzas can be grouped, only how many days of each kind exist: `ceil(days / 2)` odd days and `floor(days / 2)` even days. An odd day "spends" one big pizza (its maximum) plus three small fillers; an even day needs two big pizzas (the gain is the smaller of them) plus two fillers.

Greedy: give the `odd` heaviest pizzas to the odd days, each counting fully. Then for each even day take the next two heaviest and gain the lighter one. The rest serve as fillers. Taking odd days first is right because using a top pizza as an odd-day maximum gains it fully, while placing it on an even day gains only its partner.

## Steps

1. Sort ascending; `days = n / 4`, `odd = ceil(days / 2)`, `even = floor(days / 2)`.
2. From the end, add the `odd` largest values.
3. Then `even` times: skip one value, add the next.
4. Return the sum.

## Complexity

- **Time:** O(n log n).
- **Space:** O(n) for the sorted copy.

The total can reach about `2 · 10^10`, so C# returns `long`.
