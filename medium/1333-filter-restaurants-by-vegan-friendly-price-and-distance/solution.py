from typing import List


class Solution:
    def filterRestaurants(
        self, restaurants: List[List[int]], veganFriendly: int, maxPrice: int, maxDistance: int
    ) -> List[int]:
        # Each restaurant is [id, rating, veganFriendly, price, distance].
        kept = [
            r for r in restaurants
            if (veganFriendly == 0 or r[2] == 1) and r[3] <= maxPrice and r[4] <= maxDistance
        ]
        kept.sort(key=lambda r: (-r[1], -r[0]))  # rating desc, then id desc
        return [r[0] for r in kept]
