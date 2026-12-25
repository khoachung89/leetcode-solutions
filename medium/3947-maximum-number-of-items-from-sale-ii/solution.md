# 3947. Maximum Number of Items From Sale II

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-items-from-sale-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Item types have a factor and a price; any number of copies can be bought within a budget (up to 10^9). Each bought copy of type `i` may bring one free copy of a different type `j` whose factor is a multiple of `factor_i`, but each ordered pair `(i, j)` can be used only once. Maximise the number of copies taken home.

## Idea
If `d_i` is the number of other types whose factor is a multiple of `factor_i`, buying `c` copies of type `i` yields `c + min(c, d_i)` copies. So type `i` offers `d_i` **double** copies (price `p_i`, worth 2) and then unlimited **single** copies (worth 1). With a budget up to 10^9 a knapsack is out of the question; an exchange argument settles it instead.

Let `m` be the cheapest price of all.
1. **Singles are always bought at price `m`.** A single of a pricier type can be swapped for one at price `m` (if the cheapest type still has unused doubles, the swap even turns it into a double).
2. **Doubles costing `2m` or more are useless:** two singles cost `2m` and are worth the same.
3. **Among doubles, the cheapest come first** (swap a pricier chosen one for a cheaper unchosen one).
4. **Two singles versus one unused double cheaper than `2m`:** swapping saves money at equal value. So in some optimal plan either every useful double is bought, or at most one single is bought.

Both cases are computed by walking the useful doubles in increasing price, taking as many as fit:
- if all of them fit, the answer is `2 * doubles + leftover / m`;
- otherwise the budget ran out inside the doubles, and the answer is `2 * doubles + (1 if leftover >= m)`. (Taking one double fewer frees less than `2m`, which buys at most one more single, so it cannot help.)

The `d_i` are computed with a count of factors and a sum over multiples (harmonic, O(n log n)). Counts of doubles can reach about 10^10 in total, so use 64-bit integers; the final answer is at most about `2 * 10^9` and fits in a 32-bit signed int.

## Steps
1. Count factors; `d_i = sum of cnt over multiples of factor_i - 1`; `m = min price`.
2. Keep the pairs `(p_i, d_i)` with `d_i > 0` and `p_i < 2m`; sort by price.
3. Greedily take `t = min(d_i, rem / p_i)` doubles of each in order; stop as soon as one group does not fit completely.
4. Return `2 * doubles + rem / m` if all groups fitted, else `2 * doubles + (rem >= m ? 1 : 0)`.

## Complexity
- **Time:** O(n log n) for the multiples sum and the sort.
- **Space:** O(n).
