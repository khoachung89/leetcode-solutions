import heapq
from collections import defaultdict
from typing import List


class FoodRatings:
    def __init__(self, foods: List[str], cuisines: List[str], ratings: List[int]):
        self.rating = {}                # food -> current rating
        self.cuisine = {}               # food -> its cuisine
        self.heaps = defaultdict(list)  # cuisine -> heap of (-rating, food), may hold stale entries
        for food, cuisine, rating in zip(foods, cuisines, ratings):
            self.rating[food] = rating
            self.cuisine[food] = cuisine
            self.heaps[cuisine].append((-rating, food))
        for heap in self.heaps.values():
            heapq.heapify(heap)

    def changeRating(self, food: str, newRating: int) -> None:
        self.rating[food] = newRating
        heapq.heappush(self.heaps[self.cuisine[food]], (-newRating, food))  # old entry goes stale

    def highestRated(self, cuisine: str) -> str:
        heap = self.heaps[cuisine]
        while -heap[0][0] != self.rating[heap[0][1]]:
            heapq.heappop(heap)  # an outdated rating of that food
        return heap[0][1]
