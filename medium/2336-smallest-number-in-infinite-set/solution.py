import heapq


class SmallestInfiniteSet:
    def __init__(self):
        self.next = 1        # every number >= next is still in the set
        self.heap = []       # numbers < next that were added back
        self.in_heap = set()

    def popSmallest(self) -> int:
        if self.heap:
            x = heapq.heappop(self.heap)
            self.in_heap.discard(x)
            return x
        self.next += 1
        return self.next - 1

    def addBack(self, num: int) -> None:
        # numbers >= next are already present; so are those already in the heap
        if num < self.next and num not in self.in_heap:
            heapq.heappush(self.heap, num)
            self.in_heap.add(num)
