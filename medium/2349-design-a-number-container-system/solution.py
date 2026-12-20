import heapq
from collections import defaultdict


class NumberContainers:
    def __init__(self):
        self.at = {}                     # index -> number currently stored there
        self.heaps = defaultdict(list)   # number -> min-heap of indexes (may hold stale ones)

    def change(self, index: int, number: int) -> None:
        self.at[index] = number
        heapq.heappush(self.heaps[number], index)  # the old entry goes stale, removed lazily

    def find(self, number: int) -> int:
        heap = self.heaps.get(number)
        if not heap:
            return -1
        while heap and self.at[heap[0]] != number:
            heapq.heappop(heap)  # that index now holds another number
        return heap[0] if heap else -1
