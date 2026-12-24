# 1912. Design Movie Rental System

**Difficulty:** Hard · **Tags:** Array, Hash Table, Design, Heap (Priority Queue), Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/design-movie-rental-system/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a rental service over a fixed list of `(shop, movie, price)` copies (each shop holds at most one copy of a movie). It must support: `search(movie)`, the up to 5 cheapest shops that still have the movie in stock (ties by smaller shop id); `rent(shop, movie)`; `drop(shop, movie)`, returning a rented copy; and `report()`, the up to 5 cheapest rented copies as `[shop, movie]` (ties by shop, then movie).

## Idea

Both queries ask for the smallest few elements of a set that changes one element at a time, which is what an ordered set does (`SortedList`, `TreeSet`, `SortedSet`). Without a built-in ordered set in every language, min-heaps with **lazy deletion** give the same answers:

- one heap per movie with its unrented copies, keyed `(price, shop)`;
- one heap of rented copies, keyed `(price, shop, movie)`;
- a set `rented` with the copies currently out.

`rent` and `drop` only flip the copy's state and push it into the heap where it now belongs. The old heap entry stays where it is; it is recognised as stale (its state no longer matches the heap) and thrown away when a query pops it. A query pops valid entries until it has 5, then pushes those 5 back.

To keep heaps from collecting duplicates of the same copy, we remember whether each copy is still physically inside each heap (`inUnrented`, `inRented`). A copy that is returned before its stale entry was popped is already in its movie's heap, so `drop` pushes nothing, and the old entry simply becomes valid again. The same holds for `rent`.

## Steps

1. Constructor: store each copy's price, push `(price, shop)` into its movie's heap and mark it present there.
2. `search(movie)`: pop from that movie's heap; discard (and unmark) rented copies; keep up to 5 valid ones; push them back; return their shops.
3. `rent(shop, movie)`: add to `rented`; if the copy is not already in the rented heap, push `(price, shop, movie)` and mark it.
4. `drop(shop, movie)`: remove from `rented`; if the copy is not already in its movie heap, push `(price, shop)` and mark it.
5. `report()`: like `search` on the rented heap, discarding copies that are no longer rented.

## Complexity

- **Time:** `rent` and `drop` are O(log N). A query pops at most 5 valid entries plus some stale ones; each stale entry is popped once after the push that created it, so queries cost O(log N) amortized (with 5 as a constant).
- **Space:** O(N) for the prices, sets and heaps, where N is the number of entries (each copy is in each heap at most once).
