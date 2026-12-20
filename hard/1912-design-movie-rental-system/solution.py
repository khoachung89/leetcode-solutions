import heapq
from typing import List


class MovieRentingSystem:
    """Min-heaps with lazy deletion.

    Every (shop, movie) copy sits at most once in its movie's heap of
    unrented copies and at most once in the heap of rented copies. A copy whose
    state changed is left in place and thrown away only when it reaches the top.
    """

    def __init__(self, n: int, entries: List[List[int]]):
        self.price = {}  # (shop, movie) -> price
        self.unrented = {}  # movie -> heap of (price, shop)
        self.rented_heap = []  # heap of (price, shop, movie)
        self.rented = set()  # copies currently rented
        self.in_unrented = set()  # copies physically present in their movie heap
        self.in_rented = set()  # copies physically present in rented_heap
        for shop, movie, p in entries:
            self.price[(shop, movie)] = p
            self.unrented.setdefault(movie, []).append((p, shop))
            self.in_unrented.add((shop, movie))
        for heap in self.unrented.values():
            heapq.heapify(heap)

    def search(self, movie: int) -> List[int]:
        heap = self.unrented.get(movie, [])
        taken = []
        while heap and len(taken) < 5:
            p, shop = heapq.heappop(heap)
            if (shop, movie) in self.rented:  # stale: drop it for good
                self.in_unrented.discard((shop, movie))
                continue
            taken.append((p, shop))
        for item in taken:
            heapq.heappush(heap, item)
        return [shop for _, shop in taken]

    def rent(self, shop: int, movie: int) -> None:
        key = (shop, movie)
        self.rented.add(key)
        if key not in self.in_rented:
            heapq.heappush(self.rented_heap, (self.price[key], shop, movie))
            self.in_rented.add(key)

    def drop(self, shop: int, movie: int) -> None:
        key = (shop, movie)
        self.rented.discard(key)
        if key not in self.in_unrented:
            heapq.heappush(self.unrented[movie], (self.price[key], shop))
            self.in_unrented.add(key)

    def report(self) -> List[List[int]]:
        heap = self.rented_heap
        taken = []
        while heap and len(taken) < 5:
            item = heapq.heappop(heap)
            key = (item[1], item[2])
            if key not in self.rented:  # stale: drop it for good
                self.in_rented.discard(key)
                continue
            taken.append(item)
        for item in taken:
            heapq.heappush(heap, item)
        return [[shop, movie] for _, shop, movie in taken]
