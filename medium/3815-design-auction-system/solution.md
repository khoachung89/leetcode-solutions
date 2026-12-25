# 3815. Design Auction System

**Difficulty:** Medium · **Tags:** Hash Table, Design, Heap (Priority Queue), Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/design-auction-system/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a class that stores one bid per (user, item), supports adding, replacing and removing bids, and reports for an item the user with the highest bid (ties go to the larger user id), or -1 when the item has no bids.

## Idea

The query wants the maximum of a changing set, which suggests one max-heap per item ordered by `(amount, userId)`. The trouble is that heaps cannot delete or change an arbitrary entry cheaply. **Lazy deletion** solves this: a hash map `bids[(user, item)]` always holds the true current amount, and the heap is allowed to contain outdated entries.

- Adding or updating a bid writes the map and pushes a new heap entry; the old entry stays behind.
- Removing a bid only deletes it from the map.
- When asked for the highest bidder, look at the heap top. If the map still says that user bids exactly that amount on this item, it is the answer; otherwise the entry is stale, so pop it and look again.

Each pushed entry is popped at most once, so the cleanup cost is paid for by the pushes. A duplicate entry (same user, same amount pushed twice) is harmless: it is valid exactly when the original is.

## Steps

1. `addBid` / `updateBid`: set `bids[(user, item)] = amount`, push `(amount, user)` on the item's heap.
2. `removeBid`: delete `bids[(user, item)]`.
3. `getHighestBidder(item)`: while the heap is not empty, if the top `(amount, user)` matches `bids[(user, item)]` return `user`, else pop. Return -1 if the heap empties (or never existed).

## Complexity

- **Time:** O(log m) per update and amortized O(log m) per query, where m is the number of pushed entries.
- **Space:** O(m) for the heaps and the map.
