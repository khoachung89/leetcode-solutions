import heapq


class StockPrice:
    def __init__(self):
        self.prices = {}  # timestamp -> latest price
        self.latest = 0
        self.max_heap = []  # (-price, timestamp), may hold stale entries
        self.min_heap = []  # (price, timestamp), may hold stale entries

    def update(self, timestamp: int, price: int) -> None:
        self.prices[timestamp] = price
        self.latest = max(self.latest, timestamp)
        heapq.heappush(self.max_heap, (-price, timestamp))
        heapq.heappush(self.min_heap, (price, timestamp))

    def current(self) -> int:
        return self.prices[self.latest]

    def maximum(self) -> int:
        # Drop entries whose price was later corrected (lazy deletion).
        while -self.max_heap[0][0] != self.prices[self.max_heap[0][1]]:
            heapq.heappop(self.max_heap)
        return -self.max_heap[0][0]

    def minimum(self) -> int:
        while self.min_heap[0][0] != self.prices[self.min_heap[0][1]]:
            heapq.heappop(self.min_heap)
        return self.min_heap[0][0]
